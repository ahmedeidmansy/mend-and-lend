// The actions Mend & Lend shares with other agent sites, through its action bridge.
// bridge/agent-manifest.json loads this module in the bridge frame, which has no Mend &
// Lend page. So it reads the catalog, the sessions and the facts from a fresh store,
// the way a fresh page would. The read has the name the page's own action has
// (site-actions.js), so the network's instructions fit both.
import { App } from "../script.js";

/**
 * Shares one read with the agent sites that call this site's network: the tool catalog
 * with per-day availability, the repair café sessions with places left, the guide list,
 * today's date and the open days, and the page's facts.
 *
 * A partner's agent calls it from the partner's page. The read runs here, in a hidden
 * frame on this site's origin, with this site's own code. A partner has no reservation
 * list and no bookings, and this site shares no write: reserving and booking happen on
 * this site's own page.
 */
class BridgeActions {
  /**
   * Every site on the web may call this read: it returns only what the public page
   * shows, such as availability and opening hours. No write is shared, so no exact
   * caller list is needed.
   */
  static EVERY_SITE = ["*"];

  /**
   * Register the shared read with the bridge's registry.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(BridgeActions.readStateAction());
  }

  /**
   * Describe the shared read of the catalog, sessions, guides and facts.
   *
   * :return: The action definition.
   */
  static readStateAction() {
    return {
      name: "get_shed_state",
      description: "Read today's date, the open days, the tool catalog with how many of each tool are free on each open day, the repair café sessions with places left, the guide list, and the page's facts with links: address, opening hours, loans, repair café, phone, email and the Kettlebridge Parts Exchange. Changes nothing. Call it before answering about any of these. Reserving tools and booking slots happen on the Mend & Lend page, not through this read.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: BridgeActions.readState,
    };
  }

  /**
   * Read the site's public data with a fresh store, as a fresh page would.
   *
   * :return: The public state: no reservation list and no bookings.
   */
  static readState() {
    const store = new App();
    const state = store.getState();
    delete state.basket;
    delete state.myBookings;
    return state;
  }
}

// The bridge calls the module's registerActions export.
export const registerActions = BridgeActions.registerActions;
