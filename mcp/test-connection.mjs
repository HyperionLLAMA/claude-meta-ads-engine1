#!/usr/bin/env node
/**
 * Live Meta Marketing API connectivity check.
 * Reads token from mcp/.env (or META_ACCESS_TOKEN env var) and never prints the token.
 */

import { graphRequest } from "./meta-ads-server.mjs";

async function main() {
  console.log("Checking Meta Marketing API connection...");
  const me = await graphRequest("GET", "/me", { fields: "id,name" });
  console.log(`Identity: ${me.name} (id=${me.id})`);

  const perms = await graphRequest("GET", "/me/permissions");
  const granted = (perms.data || [])
    .filter((p) => p.status === "granted")
    .map((p) => p.permission)
    .sort();
  console.log(`Granted permissions (${granted.length}): ${granted.join(", ") || "none"}`);

  const accounts = await graphRequest("GET", "/me/adaccounts", {
    fields: "id,name,account_status,currency,timezone_name,amount_spent,business_name",
    limit: 50,
  });
  const list = accounts.data || [];
  console.log(`Accessible ad accounts (${list.length}):`);
  for (const acc of list) {
    console.log(
      `  - ${acc.id} | ${acc.name} | currency=${acc.currency} | tz=${acc.timezone_name} | status=${acc.account_status} | spent_minor=${acc.amount_spent}`
    );
  }
  if (list.length === 0) {
    console.log(
      "Note: 0 ad accounts visible. In Business Settings -> System users -> Assign assets, assign your Ad account to this System User."
    );
  }
}

main().catch((err) => {
  console.error("Connection check failed:", err.message || err);
  process.exit(1);
});
