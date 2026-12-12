#!/usr/bin/env node
/**
 * Offline MCP stdio protocol smoke test for mcp/meta-ads-server.mjs.
 */

import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const serverPath = path.join(__dirname, "meta-ads-server.mjs");

const child = spawn(process.execPath, [serverPath], {
  stdio: ["pipe", "pipe", "pipe"],
  env: { ...process.env, META_ACCESS_TOKEN: "" },
});

const rl = readline.createInterface({ input: child.stdout, crlfDelay: Infinity });
const pending = new Map();

rl.on("line", (line) => {
  const msg = JSON.parse(line);
  if (msg.id !== undefined && pending.has(msg.id)) {
    const { resolve } = pending.get(msg.id);
    pending.delete(msg.id);
    resolve(msg);
  }
});

let stderr = "";
child.stderr.on("data", (d) => {
  stderr += d.toString();
});

function send(method, params, id) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error(`Timeout waiting for response to ${method} (id=${id})`));
    }, 5000);
    pending.set(id, {
      resolve: (msg) => {
        clearTimeout(timer);
        resolve(msg);
      },
    });
    child.stdin.write(JSON.stringify({ jsonrpc: "2.0", id, method, params }) + "\n");
  });
}

function notify(method, params) {
  child.stdin.write(JSON.stringify({ jsonrpc: "2.0", method, params }) + "\n");
}

try {
  // 1. initialize
  const init = await send(
    "initialize",
    {
      protocolVersion: "2024-11-05",
      capabilities: {},
      clientInfo: { name: "smoke-test", version: "1.0.0" },
    },
    1
  );
  assert.equal(init.result.serverInfo.name, "meta-ads");
  assert.ok(init.result.capabilities.tools);

  // 2. notifications/initialized (must not reply)
  notify("notifications/initialized", {});

  // 3. ping
  const ping = await send("ping", {}, 2);
  assert.deepEqual(ping.result, {});

  // 4. tools/list
  const listed = await send("tools/list", {}, 3);
  const tools = listed.result.tools;
  assert.equal(tools.length, 15, `Expected 15 tools, got ${tools.length}`);
  for (const t of tools) {
    assert.ok(!/delete/i.test(t.name), `Unexpected delete tool: ${t.name}`);
  }

  // 5. Safety guardrails without token / before Graph call
  const actGuard = await send(
    "tools/call",
    { name: "meta_activate_entity", arguments: { entity_id: "123", confirm_publish: false } },
    4
  );
  assert.equal(actGuard.result.isError, true);
  assert.match(actGuard.result.content[0].text, /confirm_publish/);

  const pauseGuard = await send(
    "tools/call",
    {
      name: "meta_pause_entity",
      arguments: { entity_id: "123", entity_type: "campaign", confirm_campaign_pause: false },
    },
    5
  );
  assert.equal(pauseGuard.result.isError, true);
  assert.match(pauseGuard.result.content[0].text, /confirm_campaign_pause/);

  // 6. meta_get_me without token (if placeholder) or live test
  const meCall = await send("tools/call", { name: "meta_get_me", arguments: {} }, 6);
  assert.ok(Array.isArray(meCall.result.content));
  if (meCall.result.isError) {
    assert.match(
      meCall.result.content[0].text,
      /(PASTE_YOUR_TOKEN_HERE|fetch failed|Meta Graph API error)/
    );
  }

  assert.equal(stderr, "", `Unexpected stderr: ${stderr}`);
  console.log("MCP smoke test passed: initialize, ping, 15 tools, guardrails, and clean stdio.");
} finally {
  child.stdin.end();
  child.kill();
}
