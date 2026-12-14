#!/usr/bin/env node
/**
 * Local Meta Marketing API MCP Server (stdio JSON-RPC 2.0, zero dependencies).
 *
 * Enforces claude-meta-ads-engine guardrails in code:
 * - No DELETE tool exists anywhere.
 * - All created campaigns, ad sets, and ads are forced to status = PAUSED.
 * - Publishing (ACTIVE) requires confirm_publish: true.
 * - Pausing a whole campaign requires confirm_campaign_pause: true.
 * - Budget increases > 30% are blocked unless override_safety_cap: true.
 */

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ENV_PATH = path.join(__dirname, ".env");
const PLACEHOLDER_TOKEN = "PASTE_YOUR_TOKEN_HERE";
const DEFAULT_API_VERSION = "v22.0";

/**
 * Parse a simple KEY=VALUE .env file without mutating process.env globally.
 */
function parseEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const out = {};
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eqIdx = line.indexOf("=");
    if (eqIdx <= 0) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    out[key] = val;
  }
  return out;
}

/**
 * Resolve Meta token & API version dynamically so editing mcp/.env works without a server restart.
 */
function getMetaConfig() {
  const fileEnv = parseEnvFile(ENV_PATH);
  const envToken = process.env.META_ACCESS_TOKEN?.trim();
  const fileToken = fileEnv.META_ACCESS_TOKEN?.trim();
  const token =
    envToken && envToken !== PLACEHOLDER_TOKEN
      ? envToken
      : fileToken && fileToken !== PLACEHOLDER_TOKEN
        ? fileToken
        : "";

  if (!token) {
    throw new Error(
      `Meta access token is missing or still set to "${PLACEHOLDER_TOKEN}". Paste your System User token into ${ENV_PATH} (META_ACCESS_TOKEN=...) and retry.`
    );
  }

  const apiVersion =
    process.env.META_API_VERSION?.trim() ||
    fileEnv.META_API_VERSION?.trim() ||
    DEFAULT_API_VERSION;

  return { token, apiVersion };
}

function normalizeActId(id) {
  const s = String(id ?? "").trim();
  if (!s) throw new Error("ad_account_id is required.");
  return s.startsWith("act_") ? s : `act_${s}`;
}

function serializeFormValue(val) {
  if (val === undefined || val === null) return undefined;
  if (typeof val === "object") return JSON.stringify(val);
  return String(val);
}

/**
 * Perform a Meta Graph API request with Bearer token authentication.
 */
export async function graphRequest(method, endpoint, params = {}, overrideToken = null) {
  const { token: configToken, apiVersion } = getMetaConfig();
  const token = overrideToken || configToken;
  const cleanEndpoint = String(endpoint).replace(/^\/+/, "");
  const url = new URL(`https://graph.facebook.com/${apiVersion}/${cleanEndpoint}`);

  const headers = {
    Authorization: `Bearer ${token}`,
  };

  const fetchOpts = { method: method.toUpperCase(), headers };

  if (fetchOpts.method === "GET") {
    for (const [k, v] of Object.entries(params)) {
      const s = serializeFormValue(v);
      if (s !== undefined) url.searchParams.set(k, s);
    }
  } else {
    const body = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
      const s = serializeFormValue(v);
      if (s !== undefined) body.set(k, s);
    }
    headers["Content-Type"] = "application/x-www-form-urlencoded";
    fetchOpts.body = body.toString();
  }

  const res = await fetch(url, fetchOpts);
  const text = await res.text();
  let json;
  try {
    json = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(`Meta API returned non-JSON (${res.status}): ${text.slice(0, 300)}`);
  }

  if (!res.ok || json.error) {
    const err = json.error || {};
    const parts = [
      err.message || `HTTP ${res.status}`,
      err.type ? `type=${err.type}` : null,
      err.code !== undefined ? `code=${err.code}` : null,
      err.error_subcode !== undefined ? `subcode=${err.error_subcode}` : null,
      err.error_user_title ? `title="${err.error_user_title}"` : null,
      err.error_user_msg ? `detail="${err.error_user_msg}"` : null,
    ].filter(Boolean);
    throw new Error(`Meta Graph API error: ${parts.join(" | ")}`);
  }

  return json;
}

/**
 * Exchange the System User token for a Page Access Token for page-scoped endpoints.
 */
async function getPageAccessToken(pageId) {
  const cleanId = String(pageId).trim();
  try {
    const pageRes = await graphRequest("GET", `/${cleanId}`, { fields: "access_token" });
    if (pageRes?.access_token) return pageRes.access_token;
  } catch {
    // Fall back to /me/accounts below.
  }

  const accountsRes = await graphRequest("GET", "/me/accounts", {
    fields: "id,access_token",
    limit: 100,
  });
  const match = (accountsRes?.data || []).find((p) => String(p.id) === cleanId);
  if (match?.access_token) return match.access_token;

  throw new Error(
    `Could not retrieve a Page Access Token for page ${cleanId}. In Meta Business Settings -> Users -> System users -> Assign assets, assign this Page to your System User with pages_read_engagement and leads_retrieval permissions.`
  );
}

async function safeSubCall(fn) {
  try {
    return await fn();
  } catch (err) {
    return { error: err.message || String(err) };
  }
}

function actionMap(actions) {
  const map = {};
  if (!Array.isArray(actions)) return map;
  for (const item of actions) {
    if (item?.action_type) {
      map[item.action_type] = Number(item.value ?? 0);
    }
  }
  return map;
}

function enrichInsightRow(row) {
  const impressions = Number(row.impressions ?? 0);
  const actions = actionMap(row.actions);
  const cpa = actionMap(row.cost_per_action_type);
  const values = actionMap(row.action_values);
  const thruplays = actionMap(row.video_thruplay_watched_actions);

  const threeSecPlays = actions.video_view ?? 0;
  const thruplayCount =
    thruplays.video_view ?? actions.thruplay ?? actions.video_thruplay_watched_actions ?? 0;
  const linkClicks = Number(row.inline_link_clicks ?? actions.link_click ?? 0);

  const round2 = (n) => Math.round(n * 100) / 100;

  return {
    ...row,
    derived: {
      hook_rate_pct: impressions > 0 ? round2((threeSecPlays / impressions) * 100) : null,
      hold_rate_pct: impressions > 0 ? round2((thruplayCount / impressions) * 100) : null,
      link_ctr_pct: impressions > 0 ? round2((linkClicks / impressions) * 100) : null,
      key_actions: {
        lead: actions.lead ?? null,
        onsite_lead_grouped: actions["onsite_conversion.lead_grouped"] ?? null,
        purchase: actions.purchase ?? null,
        schedule: actions.schedule ?? null,
        complete_registration: actions.complete_registration ?? null,
      },
      key_cpa: {
        lead: cpa.lead ?? null,
        onsite_lead_grouped: cpa["onsite_conversion.lead_grouped"] ?? null,
        purchase: cpa.purchase ?? null,
        schedule: cpa.schedule ?? null,
      },
      purchase_value: values.purchase ?? null,
    },
  };
}

export const TOOLS = [
  {
    name: "meta_get_me",
    description:
      "Verify the Meta access token, returning the System User / account identity and granted permissions.",
    inputSchema: {
      type: "object",
      properties: {},
      additionalProperties: false,
    },
    async handler() {
      const [me, permissions] = await Promise.all([
        graphRequest("GET", "/me", { fields: "id,name" }),
        safeSubCall(() => graphRequest("GET", "/me/permissions")),
      ]);
      return { me, permissions: permissions.data ?? permissions };
    },
  },
  {
    name: "meta_list_ad_accounts",
    description:
      "List Meta ad accounts accessible to the token (ID, status, currency, time zone, spend, min daily budget).",
    inputSchema: {
      type: "object",
      properties: {
        limit: { type: "integer", description: "Max accounts to return (default 50).", default: 50 },
      },
      additionalProperties: false,
    },
    async handler(args = {}) {
      return graphRequest("GET", "/me/adaccounts", {
        fields:
          "id,name,account_status,currency,timezone_name,amount_spent,spend_cap,min_daily_budget,business_name",
        limit: args.limit ?? 50,
      });
    },
  },
  {
    name: "meta_get_account_assets",
    description:
      "Fetch Pages, Instagram accounts, pixels/datasets, and custom audiences linked to an ad account.",
    inputSchema: {
      type: "object",
      properties: {
        ad_account_id: { type: "string", description: "Ad account ID (with or without act_ prefix)." },
      },
      required: ["ad_account_id"],
      additionalProperties: false,
    },
    async handler(args) {
      const actId = normalizeActId(args.ad_account_id);
      const [promotePages, meAccounts, instagramAccounts, pixels, customAudiences] =
        await Promise.all([
          safeSubCall(() =>
            graphRequest("GET", `/${actId}/promote_pages`, { fields: "id,name", limit: 50 })
          ),
          safeSubCall(() => graphRequest("GET", "/me/accounts", { fields: "id,name", limit: 50 })),
          safeSubCall(() =>
            graphRequest("GET", `/${actId}/instagram_accounts`, {
              fields: "id,username",
              limit: 50,
            })
          ),
          safeSubCall(() =>
            graphRequest("GET", `/${actId}/adspixels`, {
              fields: "id,name,last_fired_time,enable_automatic_matching",
              limit: 50,
            })
          ),
          safeSubCall(() =>
            graphRequest("GET", `/${actId}/customaudiences`, {
              fields:
                "id,name,subtype,approximate_count_lower_bound,approximate_count_upper_bound",
              limit: 100,
            })
          ),
        ]);

      return {
        ad_account_id: actId,
        pages:
          Array.isArray(promotePages.data) && promotePages.data.length > 0
            ? promotePages
            : meAccounts,
        promote_pages: promotePages,
        instagram_accounts: instagramAccounts,
        pixels,
        custom_audiences: customAudiences,
      };
    },
  },
  {
    name: "meta_list_campaigns",
    description: "List campaigns in an ad account with objective, status, budgets, and bid strategy.",
    inputSchema: {
      type: "object",
      properties: {
        ad_account_id: { type: "string", description: "Ad account ID (with or without act_)." },
        effective_status: {
          type: "array",
          items: { type: "string" },
          description: "Optional filter e.g. ['ACTIVE', 'PAUSED'].",
        },
        limit: { type: "integer", default: 50 },
      },
      required: ["ad_account_id"],
      additionalProperties: false,
    },
    async handler(args) {
      const actId = normalizeActId(args.ad_account_id);
      const params = {
        fields:
          "id,name,objective,status,effective_status,daily_budget,lifetime_budget,bid_strategy,special_ad_categories,created_time,updated_time",
        limit: args.limit ?? 50,
      };
      if (args.effective_status?.length) {
        params.effective_status = args.effective_status;
      }
      return graphRequest("GET", `/${actId}/campaigns`, params);
    },
  },
  {
    name: "meta_list_adsets",
    description:
      "List ad sets under an ad account or campaign, including optimization goal, budgets, targeting, and learning stage.",
    inputSchema: {
      type: "object",
      properties: {
        parent_id: {
          type: "string",
          description: "Ad account ID (act_...) or campaign ID.",
        },
        effective_status: {
          type: "array",
          items: { type: "string" },
        },
        limit: { type: "integer", default: 100 },
      },
      required: ["parent_id"],
      additionalProperties: false,
    },
    async handler(args) {
      const params = {
        fields:
          "id,name,campaign_id,status,effective_status,daily_budget,lifetime_budget,optimization_goal,billing_event,bid_strategy,destination_type,targeting,promoted_object,attribution_spec,learning_stage_info,start_time,updated_time",
        limit: args.limit ?? 100,
      };
      if (args.effective_status?.length) {
        params.effective_status = args.effective_status;
      }
      return graphRequest("GET", `/${String(args.parent_id).trim()}/adsets`, params);
    },
  },
  {
    name: "meta_list_ads",
    description:
      "List ads under an ad account, campaign, or ad set, including creative text, CTA, URL tags, and review issues.",
    inputSchema: {
      type: "object",
      properties: {
        parent_id: {
          type: "string",
          description: "Ad account ID (act_...), campaign ID, or ad set ID.",
        },
        effective_status: {
          type: "array",
          items: { type: "string" },
        },
        limit: { type: "integer", default: 100 },
      },
      required: ["parent_id"],
      additionalProperties: false,
    },
    async handler(args) {
      const params = {
        fields:
          "id,name,adset_id,campaign_id,status,effective_status,tracking_specs,issues_info,created_time,updated_time,creative{id,name,title,body,call_to_action_type,url_tags,thumbnail_url,object_story_spec}",
        limit: args.limit ?? 100,
      };
      if (args.effective_status?.length) {
        params.effective_status = args.effective_status;
      }
      return graphRequest("GET", `/${String(args.parent_id).trim()}/ads`, params);
    },
  },
  {
    name: "meta_get_insights",
    description:
      "Pull performance insights (spend, impressions, CPM, link CTR, actions, CPA, hook rate, hold rate) at account, campaign, adset, or ad level.",
    inputSchema: {
      type: "object",
      properties: {
        object_id: {
          type: "string",
          description: "Ad account ID (act_...), campaign ID, ad set ID, or ad ID.",
        },
        level: {
          type: "string",
          enum: ["account", "campaign", "adset", "ad"],
          default: "ad",
        },
        date_preset: {
          type: "string",
          description: "Meta date preset e.g. today, yesterday, last_3d, last_7d, last_30d, this_month.",
          default: "last_7d",
        },
        time_range: {
          type: "object",
          properties: {
            since: { type: "string", description: "YYYY-MM-DD" },
            until: { type: "string", description: "YYYY-MM-DD" },
          },
          required: ["since", "until"],
          description: "Optional explicit date range (overrides date_preset).",
        },
        time_increment: {
          type: "string",
          description: "Optional e.g. '1' for daily breakdown or 'all_days'.",
        },
        limit: { type: "integer", default: 100 },
      },
      required: ["object_id"],
      additionalProperties: false,
    },
    async handler(args) {
      const params = {
        level: args.level ?? "ad",
        fields:
          "account_currency,campaign_id,campaign_name,adset_id,adset_name,ad_id,ad_name,impressions,reach,frequency,spend,cpm,clicks,inline_link_clicks,inline_link_click_ctr,ctr,cpc,actions,cost_per_action_type,action_values,video_thruplay_watched_actions",
        limit: args.limit ?? 100,
      };
      if (args.time_range) {
        params.time_range = args.time_range;
      } else {
        params.date_preset = args.date_preset ?? "last_7d";
      }
      if (args.time_increment !== undefined) {
        params.time_increment = args.time_increment;
      }
      const res = await graphRequest("GET", `/${String(args.object_id).trim()}/insights`, params);
      return {
        ...res,
        data: Array.isArray(res.data) ? res.data.map(enrichInsightRow) : res.data,
      };
    },
  },
  {
    name: "meta_get_activities",
    description: "Read recent change-history activities on an ad account for audit logging.",
    inputSchema: {
      type: "object",
      properties: {
        ad_account_id: { type: "string" },
        limit: { type: "integer", default: 30 },
      },
      required: ["ad_account_id"],
      additionalProperties: false,
    },
    async handler(args) {
      const actId = normalizeActId(args.ad_account_id);
      return graphRequest("GET", `/${actId}/activities`, {
        fields:
          "event_type,event_time,object_id,object_name,actor_name,translated_event_type,extra_data",
        limit: args.limit ?? 30,
      });
    },
  },
  {
    name: "meta_list_leadgen_forms",
    description: "List Instant Forms (leadgen forms) on a Facebook Page to inspect questions and thank-you screens.",
    inputSchema: {
      type: "object",
      properties: {
        page_id: { type: "string", description: "Facebook Page ID." },
        limit: { type: "integer", default: 50 },
      },
      required: ["page_id"],
      additionalProperties: false,
    },
    async handler(args) {
      const pageId = String(args.page_id).trim();
      const pageToken = await getPageAccessToken(pageId);
      return graphRequest(
        "GET",
        `/${pageId}/leadgen_forms`,
        {
          fields:
            "id,name,status,leads_count,questions,privacy_policy_url,follow_up_action_url,thank_you_page,context_card",
          limit: args.limit ?? 50,
        },
        pageToken
      );
    },
  },
  {
    name: "meta_create_draft_campaign",
    description:
      "Create a PAUSED draft campaign (never active). Omit daily_budget for ABO fair tests; pass daily_budget (minor currency units) for CBO.",
    inputSchema: {
      type: "object",
      properties: {
        ad_account_id: { type: "string" },
        name: { type: "string" },
        objective: {
          type: "string",
          description: "e.g. OUTCOME_LEADS, OUTCOME_SALES, OUTCOME_ENGAGEMENT",
        },
        special_ad_categories: {
          type: "array",
          items: { type: "string" },
          default: [],
        },
        daily_budget: {
          type: "integer",
          description: "Optional campaign daily budget in minor currency units (e.g. pence/cents).",
        },
        bid_strategy: { type: "string", description: "Optional e.g. LOWEST_COST_WITHOUT_CAP" },
      },
      required: ["ad_account_id", "name", "objective"],
      additionalProperties: false,
    },
    async handler(args) {
      const actId = normalizeActId(args.ad_account_id);
      const payload = {
        name: args.name,
        objective: args.objective,
        status: "PAUSED", // Enforced guardrail: drafts only
        special_ad_categories: args.special_ad_categories ?? [],
      };
      if (args.daily_budget !== undefined) {
        payload.daily_budget = args.daily_budget;
      } else {
        payload.is_adset_budget_sharing_enabled = false;
      }
      if (args.bid_strategy) payload.bid_strategy = args.bid_strategy;

      const created = await graphRequest("POST", `/${actId}/campaigns`, payload);
      const readBack = await graphRequest("GET", `/${created.id}`, {
        fields: "id,name,objective,status,effective_status,daily_budget,special_ad_categories",
      });
      return { created, read_back: readBack };
    },
  },
  {
    name: "meta_create_draft_adset",
    description: "Create a PAUSED draft ad set under an existing campaign (never active).",
    inputSchema: {
      type: "object",
      properties: {
        ad_account_id: { type: "string" },
        campaign_id: { type: "string" },
        name: { type: "string" },
        optimization_goal: { type: "string", description: "e.g. LEAD_GENERATION, OFFSITE_CONVERSIONS" },
        billing_event: { type: "string", default: "IMPRESSIONS" },
        daily_budget: { type: "integer", description: "In minor currency units (for ABO ad sets)." },
        targeting: { type: "object", description: "Meta targeting spec object." },
        promoted_object: { type: "object", description: "e.g. { page_id } or { pixel_id, custom_event_type }" },
        destination_type: { type: "string", description: "e.g. ON_AD, WEBSITE" },
        bid_strategy: { type: "string" },
        start_time: { type: "string", description: "Optional ISO8601 timestamp." },
      },
      required: ["ad_account_id", "campaign_id", "name", "optimization_goal", "targeting"],
      additionalProperties: false,
    },
    async handler(args) {
      const actId = normalizeActId(args.ad_account_id);
      const payload = {
        campaign_id: args.campaign_id,
        name: args.name,
        status: "PAUSED", // Enforced guardrail: drafts only
        optimization_goal: args.optimization_goal,
        billing_event: args.billing_event ?? "IMPRESSIONS",
        targeting: args.targeting,
      };
      if (args.daily_budget !== undefined) payload.daily_budget = args.daily_budget;
      if (args.promoted_object) payload.promoted_object = args.promoted_object;
      if (args.destination_type) payload.destination_type = args.destination_type;
      if (args.bid_strategy) payload.bid_strategy = args.bid_strategy;
      if (args.start_time) payload.start_time = args.start_time;

      const created = await graphRequest("POST", `/${actId}/adsets`, payload);
      const readBack = await graphRequest("GET", `/${created.id}`, {
        fields: "id,name,campaign_id,status,effective_status,daily_budget,optimization_goal",
      });
      return { created, read_back: readBack };
    },
  },
  {
    name: "meta_create_draft_ad",
    description: "Create a PAUSED draft ad inside an ad set (never active).",
    inputSchema: {
      type: "object",
      properties: {
        ad_account_id: { type: "string" },
        adset_id: { type: "string" },
        name: { type: "string" },
        creative: {
          type: "object",
          description: "Inline creative object or { creative_id: '...' }.",
        },
        tracking_specs: { type: "array", items: { type: "object" } },
      },
      required: ["ad_account_id", "adset_id", "name", "creative"],
      additionalProperties: false,
    },
    async handler(args) {
      const actId = normalizeActId(args.ad_account_id);
      const payload = {
        adset_id: args.adset_id,
        name: args.name,
        status: "PAUSED", // Enforced guardrail: drafts only
        creative: args.creative,
      };
      if (args.tracking_specs) payload.tracking_specs = args.tracking_specs;

      const created = await graphRequest("POST", `/${actId}/ads`, payload);
      const readBack = await graphRequest("GET", `/${created.id}`, {
        fields: "id,name,adset_id,status,effective_status,creative{id,name}",
      });
      return { created, read_back: readBack };
    },
  },
  {
    name: "meta_pause_entity",
    description:
      "Pause an ad, ad set, or campaign. Pausing an entire campaign requires confirm_campaign_pause: true.",
    inputSchema: {
      type: "object",
      properties: {
        entity_id: { type: "string" },
        entity_type: { type: "string", enum: ["ad", "adset", "campaign"] },
        confirm_campaign_pause: {
          type: "boolean",
          default: false,
          description: "Must be true when entity_type is 'campaign'.",
        },
      },
      required: ["entity_id", "entity_type"],
      additionalProperties: false,
    },
    async handler(args) {
      if (args.entity_type === "campaign" && args.confirm_campaign_pause !== true) {
        throw new Error(
          "Safety block: pausing an entire campaign requires confirm_campaign_pause: true."
        );
      }
      const res = await graphRequest("POST", `/${String(args.entity_id).trim()}`, {
        status: "PAUSED",
      });
      const readBack = await graphRequest("GET", `/${String(args.entity_id).trim()}`, {
        fields: "id,name,status,effective_status",
      });
      return { updated: res, read_back: readBack };
    },
  },
  {
    name: "meta_activate_entity",
    description:
      "Publish/activate a PAUSED campaign, ad set, or ad. Only call after ready-to-launch checks pass and the user explicitly asks to publish.",
    inputSchema: {
      type: "object",
      properties: {
        entity_id: { type: "string" },
        confirm_publish: {
          type: "boolean",
          description: "Must be true to confirm the user explicitly asked to publish.",
        },
      },
      required: ["entity_id", "confirm_publish"],
      additionalProperties: false,
    },
    async handler(args) {
      if (args.confirm_publish !== true) {
        throw new Error(
          "Safety block: meta_activate_entity requires confirm_publish: true after user approval."
        );
      }
      const res = await graphRequest("POST", `/${String(args.entity_id).trim()}`, {
        status: "ACTIVE",
      });
      const readBack = await graphRequest("GET", `/${String(args.entity_id).trim()}`, {
        fields: "id,name,status,effective_status",
      });
      return { updated: res, read_back: readBack };
    },
  },
  {
    name: "meta_update_budget",
    description:
      "Update daily_budget (minor currency units) on a campaign or ad set. Increases above +30% are blocked unless override_safety_cap: true.",
    inputSchema: {
      type: "object",
      properties: {
        entity_id: { type: "string", description: "Campaign ID or Ad Set ID." },
        daily_budget: {
          type: "integer",
          description: "New daily budget in minor currency units (e.g. 2000 for 20.00).",
        },
        override_safety_cap: {
          type: "boolean",
          default: false,
          description: "Set true only if the user explicitly approved a >30% budget jump.",
        },
      },
      required: ["entity_id", "daily_budget"],
      additionalProperties: false,
    },
    async handler(args) {
      const entityId = String(args.entity_id).trim();
      const newBudget = Number(args.daily_budget);
      if (!Number.isInteger(newBudget) || newBudget <= 0) {
        throw new Error("daily_budget must be a positive integer in minor currency units.");
      }

      const before = await graphRequest("GET", `/${entityId}`, {
        fields: "id,name,daily_budget,status,effective_status",
      });
      const currentBudget = before.daily_budget ? Number(before.daily_budget) : null;

      if (currentBudget && currentBudget > 0) {
        const ratio = (newBudget - currentBudget) / currentBudget;
        if (ratio > 0.3 && args.override_safety_cap !== true) {
          throw new Error(
            `Safety block: raising daily_budget from ${currentBudget} to ${newBudget} (+${Math.round(
              ratio * 100
            )}%) exceeds the +30% scale-check guardrail. Pass override_safety_cap: true only with explicit user approval.`
          );
        }
      }

      const res = await graphRequest("POST", `/${entityId}`, { daily_budget: newBudget });
      const after = await graphRequest("GET", `/${entityId}`, {
        fields: "id,name,daily_budget,status,effective_status",
      });
      return { updated: res, before, after };
    },
  },
];

const TOOL_MAP = new Map(TOOLS.map((t) => [t.name, t]));

function writeRpc(msg) {
  process.stdout.write(JSON.stringify(msg) + "\n");
}

async function handleRequest(msg) {
  if (!msg || typeof msg !== "object") return;
  const { id, method, params } = msg;

  // Notifications carry no id and expect no response.
  if (id === undefined || id === null) return;

  try {
    if (method === "initialize") {
      writeRpc({
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: params?.protocolVersion || "2024-11-05",
          capabilities: { tools: {} },
          serverInfo: { name: "meta-ads", version: "0.1.0" },
        },
      });
      return;
    }

    if (method === "ping") {
      writeRpc({ jsonrpc: "2.0", id, result: {} });
      return;
    }

    if (method === "tools/list") {
      writeRpc({
        jsonrpc: "2.0",
        id,
        result: {
          tools: TOOLS.map(({ name, description, inputSchema }) => ({
            name,
            description,
            inputSchema,
          })),
        },
      });
      return;
    }

    if (method === "tools/call") {
      const toolName = params?.name;
      const tool = TOOL_MAP.get(toolName);
      if (!tool) {
        writeRpc({
          jsonrpc: "2.0",
          id,
          result: {
            isError: true,
            content: [{ type: "text", text: `Unknown tool: ${toolName}` }],
          },
        });
        return;
      }

      try {
        const result = await tool.handler(params?.arguments ?? {});
        writeRpc({
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: JSON.stringify(result, null, 2) }],
          },
        });
      } catch (err) {
        writeRpc({
          jsonrpc: "2.0",
          id,
          result: {
            isError: true,
            content: [{ type: "text", text: String(err?.message || err) }],
          },
        });
      }
      return;
    }

    writeRpc({
      jsonrpc: "2.0",
      id,
      error: { code: -32601, message: `Method not found: ${method}` },
    });
  } catch (err) {
    writeRpc({
      jsonrpc: "2.0",
      id,
      error: { code: -32603, message: String(err?.message || err) },
    });
  }
}

export function startServer() {
  const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
  rl.on("line", (line) => {
    const trimmed = line.trim();
    if (!trimmed) return;
    try {
      const msg = JSON.parse(trimmed);
      void handleRequest(msg);
    } catch (err) {
      process.stderr.write(`Invalid JSON-RPC input: ${err.message}\n`);
    }
  });
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  startServer();
}
