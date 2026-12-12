# Local Meta Ads MCP Server

Zero-dependency Node.js stdio MCP server connecting Antigravity (or any MCP client) directly to the **Meta Marketing API** (`graph.facebook.com`) using your own Meta Business System User token. No middleman, no monthly call caps.

## Setup (2 minutes)

1. In **Meta Business Settings** (`business.facebook.com/settings`):
   - **Users → System users**: select your System User → **Assign assets** → assign your **Ad account** (View performance or Manage campaigns), **Facebook Page**, and **Dataset/Pixel**.
   - Click **Generate token** → select your Marketing API app → grant `ads_read` (and `ads_management` + `pages_read_engagement` if you want draft creation, pausing, and budget raises).
2. Copy `mcp/.env.example` to `mcp/.env` (gitignored) and paste your token:
   ```env
   META_ACCESS_TOKEN=your_token_here
   META_API_VERSION=v22.0
   ```
3. Verify the connection:
   ```bash
   node mcp/test-connection.mjs
   ```
4. Register in Antigravity (`~/.gemini/config/mcp_config.json`):
   ```json
   {
     "mcpServers": {
       "meta-ads": {
         "command": "node",
         "args": ["C:\\path\\to\\claude-meta-ads-engine1\\mcp\\meta-ads-server.mjs"]
       }
     }
   }
   ```

## Guardrails enforced in code
- **No delete tool** exists anywhere in the server.
- **Drafts only:** `meta_create_draft_campaign`, `meta_create_draft_adset`, and `meta_create_draft_ad` hardcode `status: "PAUSED"`.
- **Publish gate:** `meta_activate_entity` refuses unless `confirm_publish: true` is passed.
- **Campaign-pause gate:** `meta_pause_entity` refuses to pause an entire campaign unless `confirm_campaign_pause: true` is passed.
- **Budget safety cap:** `meta_update_budget` blocks any daily budget increase above `+30%` unless `override_safety_cap: true` is passed.
