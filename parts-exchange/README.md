# Kettlebridge Parts Exchange — donated spare parts, free to take

An open agentic website, built to the [Open Agentic Web MVP specification](https://github.com/cognizant-ai-labs/agentic-web). It is the companion site that [Mend & Lend](../mend-and-lend/README.md) calls: any agentic website on the web may ask its network what is on the shelves, and its bridge shares the live read with every site (`callerOrigins: ["*"]`) because it returns only what the public page shows.

**Kettlebridge is fictional. All parts are demonstration data. Nothing is reserved, posted or paid for.**

## Run it

From the agentic-web repository root (Node.js 22 or newer):

```shell
node skills/agentify-website/scripts/serve_site.mjs <this folder> --port 8081
```

Open the printed URL. To chat, expand **⚙ AI model settings** and add a key for the default provider (hosted Otari, model `alibaba/qwen3.8-flash`), or connect OpenRouter. The assistant sends the visitor's messages, and the page data it reads, to the LLM provider the visitor picks. Afterwards, select **Delete setup** and close the tab.

## The agent network

Network `parts_exchange`, one agent, **parts_exchange_assistant**, with one site action:

| Action | Effect | What it does |
| --- | --- | --- |
| `get_parts_state` | read | Today's date, the shelves (names, categories, condition, quantities, shelf), page facts and links |

The site shares no write: parts are taken in person, first come, first served, so the assistant declines holds and reservations and points to the opening hours.

Other agent sites call this network at `<site base>/parts_exchange`. They get only `get_parts_state` through the bridge.

## Tests

```shell
node skills/agentify-website/scripts/build_network.mjs parts_exchange.hocon --manifest agent-manifest.json --check
node --test "tests/*.test.mjs"
node skills/agentify-website/scripts/check_partner.mjs http://localhost:8081/parts_exchange
node conformance/check_site.mjs http://localhost:8081/ --local-site
```

Last run: build clean; 8/8 Node tests pass; `check_partner.mjs` OK as called from Mend & Lend's origin; the official Stage 1 conformance check reports **PASS** (the one real model request is skipped without an Otari key).

## Files

`index.html`, `styles.css`, `assistant.css`, `script.js` (page + catalog), `site-actions.js`, `site.js` (assistant mount), `chat-follow.js`, `parts_exchange.hocon`, `parts_exchange.network.json` (built — do not edit), `agent-manifest.json`, `links.json`, `agent-mcp.json`, `.well-known/`, `bridge/`, `runtime/` (the reference browser runtime, unchanged), `tests/`.

## Limits

- Static hosting only; the stock shown is sample data.
- The LLM provider must allow browser CORS.
- Everything in the network file, including the agent's instructions, is public by design.
