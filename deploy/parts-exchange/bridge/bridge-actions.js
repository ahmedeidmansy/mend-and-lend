// The actions the Parts Exchange shares with other agent sites, through its action
// bridge. bridge/agent-manifest.json loads this module in the bridge frame, which has
// no Parts Exchange page, so it reads the catalog from a fresh store, as a fresh page
// would. The read has the name the page's own action has (site-actions.js), so the
// network's instructions fit both.
import { App } from "../script.js";

/**
 * Shares the shelves read with the agent sites that call this site's network.
 *
 * A partner's agent calls it from the partner's page. The read runs here, in a hidden
 * frame on this site's origin, with this site's own code. This site shares no write:
 * parts are taken in person, first come, first served.
 */
class BridgeActions {
  /**
   * Every site on the web may call this read: it returns only what the public page
   * shows, such as stock and opening hours. No write is shared, so no exact caller
   * list is needed.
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
   * Describe the shared read of the shelves and the facts.
   *
   * :return: The action definition.
   */
  static readStateAction() {
    return {
      name: "get_parts_state",
      description: "Read today's date, the donated parts on the shelves (names, categories, condition, how many, shelf), and the page's facts with links: address, opening hours, donations, phone, email and Mend & Lend, the repair café and tool library. Changes nothing. Call it before answering about any of these. Parts cannot be reserved or posted: first come, first served.",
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
   * :return: The public state.
   */
  static readState() {
    const store = new App();
    return store.getState();
  }
}

// The bridge calls the module's registerActions export.
export const registerActions = BridgeActions.registerActions;
