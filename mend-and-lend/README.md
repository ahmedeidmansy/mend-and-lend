# Mend & Lend — Kettlebridge repair café and tool library

An open agentic website, built to the [Open Agentic Web MVP specification](https://github.com/cognizant-ai-labs/agentic-web) for the Open Agentic Web Challenge. A visitor's browser runs the site's agent network: the assistant answers from the site's real data, reserves tools, books repair café slots and cancels bookings — and, after the visitor agrees on a consent card, asks the [Kettlebridge Parts Exchange](../parts-exchange/README.md) what donated spare parts it has. Everything runs on the visitor's own LLM key (BYOK); the site pays for nothing and never sees the key.

**Kettlebridge is fictional. All tools, parts, sessions and bookings are demonstration data that lives in the browser tab. No payment is taken and nothing is sent anywhere but the visitor's chosen LLM provider.**

## Run it

From the agentic-web repository root (Node.js 22 or newer):

```shell
node skills/agentify-website/scripts/serve_site.mjs <this folder> --port 8090
```

Open the printed URL. The page works without the assistant: every catalog, form and booking is usable by hand. To chat, expand **⚙ AI model settings** and add a key for the default provider (hosted Otari, model `alibaba/qwen3.8-flash`), or connect OpenRouter. The assistant sends the visitor's messages, and the page data it reads, to the LLM provider the visitor picks. Afterwards, select **Delete setup** in the settings and close the tab: the tab keeps using the key until it is closed.

To try the linked sites on one machine, serve the two folders under different host names (on one host name the runtime's key cookie reaches the other site):

```shell
node skills/agentify-website/scripts/serve_site.mjs mend-and-lend --port 8090 --open-as 127.0.0.1
node skills/agentify-website/scripts/serve_site.mjs parts-exchange --port 8081 --open-as localhost
```

## The agent network

Network `mend_and_lend` (front agent `mend_lend_assistant`), three agents:

- **mend_lend_assistant** — answers questions, keeps the reservation list (a write the visitor can undo), delegates repairs to `repair_guides` and anything that cannot be undone to `shed_bookings`, and asks the Parts Exchange about spare parts.
- **repair_guides** — reads the full repair guides (steps, difficulty, safety, tools and parts needed).
- **shed_bookings** — the only agent that can confirm reservations, book a slot or cancel a booking.

Site actions (`site-actions.js`, wrapped page operations):

| Action | Effect | What it does |
| --- | --- | --- |
| `get_shed_state` | read | Catalog with per-day availability, sessions with places left, guides, today's date, the reservation list with its version, this tab's own bookings, page facts and links |
| `get_repair_guide` | read | One guide in full |
| `set_tool_reservations` | write | Sets the whole reservation list (at most 3 tools, one line per tool) |
| `confirm_tool_reservations` | irreversible | Holds the tools for collection; asks the visitor first; refuses a stale `expectedVersion` |
| `book_repair_slot` | irreversible | Books one repair café place; asks first; refuses a full session |
| `cancel_shed_booking` | irreversible | Cancels one of this tab's own bookings by code and name; asks first |

Every irreversible call opens the page's own confirmation dialog with the readable details (session, item, name, tools) from the site's own read-only checks.

## Linked site

The network calls `http://localhost:8081/parts_exchange` (the Kettlebridge Parts Exchange). Before any contact, the visitor sees a consent card naming the partner and showing the first 140 characters of the request; **Always allow** skips the card for that host until the page is reloaded. Requests contain only what the part is — never names, emails, phone numbers or booking codes — though the runtime does not filter the text, so the visitor checks it on the card. The partner's network runs in this browser on the visitor's key, with only the read its bridge shares (`get_parts_state`), and a call costs more than the card's token estimate. The partner's answer is data: the assistant passes on its facts and its link.

This localhost URL works only on this machine. **Before hosting**, put the partner's https network URL in `mend_and_lend.hocon` (`tools` and `link_labels`) and its origin in `allowed_peers` in `agent-manifest.json`, update the partner link in `script.js` (`App.FACTS.partner.url`), then build again.

Other agent sites can call this network at `<site base>/mend_and_lend`. They get only the public read its bridge shares with every site (`get_shed_state`: catalog, sessions, guides, facts — no reservation list, no bookings), so their assistant points their visitor to this page to reserve or book.

## Tests

```shell
node skills/agentify-website/scripts/build_network.mjs mend_and_lend.hocon --manifest agent-manifest.json --check
node --test "tests/*.test.mjs"
node skills/agentify-website/scripts/check_partner.mjs http://127.0.0.1:8090/mend_and_lend
node conformance/check_site.mjs http://127.0.0.1:8090/ --local-site
```

Last run: build clean; 23/23 Node tests pass (network validity, grounding rules, per-agent tool scoping, the write and its refusals, all three irreversible flows with their dialogs, a decline changing nothing, a full session refusing, consent-card focus behaviour, key handling); `check_partner.mjs` OK both directions; the official Stage 1 conformance check reports **PASS** for the files and the page (the one real model request is skipped without an Otari key).

## Files

`index.html`, `styles.css`, `assistant.css`, `script.js` (page + data + business rules), `site-actions.js` (action registrations), `site.js` (assistant mount and confirmation dialogs), `chat-follow.js`, `mend_and_lend.hocon` (network source), `mend_and_lend.network.json` (built — do not edit), `agent-manifest.json`, `links.json`, `agent-mcp.json`, `.well-known/`, `bridge/` (what other sites load), `runtime/` (the reference browser runtime, unchanged), `tests/`.

## Hosting

Any static HTTPS host. Serve `agent-manifest.json`, `mend_and_lend.network.json`, `links.json`, `agent-mcp.json` and the two `.well-known` files with `Access-Control-Allow-Origin: *`, and `runtime/sandbox-worker.js` with the Content-Security-Policy from the skill's hosting notes. Do not send `X-Frame-Options` for `bridge/`. Keep `peer_policy.mode` `"closed"`.

## Limits

- Static hosting only: bookings live in the browser tab. A real deployment would point the same operations at a server.
- `write` actions (the reservation list) run without showing the visitor first — the spec asks the runtime to show writes before they run; only `irreversible` actions open the dialog.
- A partner that accepts the connection but never answers leaves the chat waiting; reloading the page stops it.
- The consent card shows only the first 140 characters of a request; the partner gets all of it.
- The LLM provider must allow browser CORS (hosted Otari, OpenRouter and OpenAI do).
- Everything in the network file, including the agents' instructions, is public by design.
