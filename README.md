# Mend & Lend

A fictional repair café and tool library, linked to a second website, Kettlebridge Parts Exchange. The browser runs the agent network, asks before contacting the partner, and asks separately before confirming or cancelling a demo booking. Both sites also work without the assistant. The stock and bookings are fictional, and nothing is paid for or reserved in the real world.

The source is browsable in [Mend & Lend](./mend-and-lend) and [Parts Exchange](./parts-exchange). The static bundles under `deploy/` are ready for the existing HTTPS hosts.

[Download the complete source](./mend-and-lend-source.zip). It includes both sites, their agent network definitions, browser runtimes, tests and local setup notes. The source snapshot uses loopback addresses for a reproducible two-site local demo; public hosting needs two distinct HTTPS origins and the included response headers.

The browser runtime is based on the organizer's [Open Agentic Web reference runtime](https://github.com/cognizant-ai-labs/agentic-web). Its Apache 2.0 license and attribution are included with the source. No additional licensing terms are granted for the prototype by this repository.
