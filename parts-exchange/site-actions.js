// Registers the Parts Exchange's read with the agent runtime.
// agent-manifest.json loads this module through "actions.module". Only the names in
// "actions.agentTools" become model tools, called website_<name>.
import { App } from "./script.js";

/**
 * Describes the Parts Exchange page's read as an action the agents can call.
 */
class SiteActions {
  /**
   * Register every site action with the runtime.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(SiteActions.readStateAction());
  }

  /**
   * Describe the read action that returns the shelves and the page's facts.
   *
   * :return: The action definition.
   */
  static readStateAction() {
    return {
      name: "get_parts_state",
      description: "Read today's date, the donated parts on the shelves (names, categories, condition, how many, shelf), and the page's facts with links: address, opening hours, donations, phone, email and Mend & Lend, the repair café and tool library. Call it before answering about any of these, and again in each turn that needs it. Changes nothing.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: SiteActions.readState,
    };
  }

  /**
   * Return a fresh copy of the page state.
   *
   * :return: The page state as plain JSON data.
   */
  static readState() {
    return App.page.getState();
  }
}

// The runtime calls the module's registerActions export.
export const registerActions = SiteActions.registerActions;
