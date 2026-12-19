// Registers Mend & Lend's operations with the agent runtime.
// agent-manifest.json loads this module through "actions.module". Only the names in
// "actions.agentTools" become model tools, called website_<name>.
//
// Each action wraps a method on App.page, the page object script.js exports, so the
// assistant and the page's own buttons share one set of rules. This module imports
// script.js by the same URL index.html loads it from, so both use the same page state.
import { App } from "./script.js";

/**
 * Describes the Mend & Lend page's operations as actions the agents can call.
 *
 * The runtime checks arguments against inputSchema before execute runs, and asks the
 * visitor to confirm "irreversible" actions first. Operations refuse bad input by
 * returning {ok: false, reason, field} and change nothing then.
 */
class SiteActions {
  /**
   * Register every site action with the runtime.
   *
   * :param actions: The runtime registry facade with a register(definition) method.
   */
  static registerActions(actions) {
    actions.register(SiteActions.readStateAction());
    actions.register(SiteActions.readGuideAction());
    actions.register(SiteActions.setReservationsAction());
    actions.register(SiteActions.confirmReservationsAction());
    actions.register(SiteActions.bookSlotAction());
    actions.register(SiteActions.cancelBookingAction());
  }

  /**
   * Describe the read action that returns the page's data and current state.
   *
   * :return: The action definition.
   */
  static readStateAction() {
    return {
      name: "get_shed_state",
      description: "Read today's date, the open days, the tool catalog with how many of each tool are free on each open day, the repair café sessions with places left, the guide list, the reservation list with its version, this tab's own bookings, and the page's facts with links: address, opening hours, loans, repair café, phone, email and the Kettlebridge Parts Exchange. Call it before answering about any of these, and again in each turn that needs it: the visitor can also use the page.",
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

  /**
   * Describe the read that returns one repair guide in full.
   *
   * :return: The action definition.
   */
  static readGuideAction() {
    return {
      name: "get_repair_guide",
      description: "Read one repair guide: its steps, difficulty, time, safety note, and the tools and parts it needs. The guide list is in website_get_shed_state. Changes nothing.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["id"],
        properties: {
          id: {
            type: "string",
            enum: App.GUIDES.map((guide) => guide.id),
            description: "Guide id from website_get_shed_state.",
          },
        },
      },
      execute: SiteActions.readGuide,
    };
  }

  /**
   * Read one guide through the page's own operation.
   *
   * :param args: The validated arguments with id.
   * :return: The guide, or a refusal.
   */
  static readGuide(args) {
    return App.page.getGuide(args.id);
  }

  /**
   * Describe the write that sets the reservation list.
   *
   * :return: The action definition.
   */
  static setReservationsAction() {
    return {
      name: "set_tool_reservations",
      description: "Call it only when the visitor asks to reserve tools. Sets the whole reservation list: one line per tool, each with a tool id and a collection day, from website_get_shed_state. At most 3 tools, one line per tool. Checks every line before changing any: unknown tools, days the library is closed and tools already fully reserved for that day are refused. Returns the list with its new version, or ok false with a reason. Does not confirm the reservation.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["lines"],
        properties: {
          lines: {
            type: "array",
            minItems: 1,
            maxItems: App.MAX_BASKET,
            description: "One line per tool to reserve.",
            items: {
              type: "object",
              additionalProperties: false,
              required: ["toolId", "day"],
              properties: {
                toolId: {
                  type: "string",
                  enum: App.TOOLS.map((tool) => tool.id),
                  description: "Tool id from website_get_shed_state.",
                },
                day: {
                  type: "string",
                  maxLength: 10,
                  description: "Collection day as YYYY-MM-DD: one of the openDays dates from website_get_shed_state.",
                },
              },
            },
          },
        },
      },
      execute: SiteActions.setReservations,
    };
  }

  /**
   * Set the reservation list through the page's own operation.
   *
   * :param args: The validated arguments with lines.
   * :return: The updated list, or a refusal.
   */
  static setReservations(args) {
    return App.page.setReservations(args.lines);
  }

  /**
   * Describe the irreversible confirmation of the reservation list.
   *
   * :return: The action definition.
   */
  static confirmReservationsAction() {
    return {
      name: "confirm_tool_reservations",
      description: "Confirm the whole current reservation list, so the tools are held for collection. First ask for the visitor's name. In the turn you call it, first call website_get_shed_state and wait for its result: this needs its current version, and results from earlier turns are not kept. The browser asks the visitor to confirm. The site refuses a stale expectedVersion. Returns the collection code. No payment is taken.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["visitorName", "expectedVersion"],
        properties: {
          visitorName: {
            type: "string",
            maxLength: 100,
            description: "The name the visitor gave, to hold the tools under.",
          },
          expectedVersion: {
            type: "integer",
            minimum: 0,
            description: "The latest list version in this turn: from website_get_shed_state, or from a change made after that read.",
          },
        },
      },
      execute: SiteActions.confirmReservations,
    };
  }

  /**
   * Confirm the reservation list through the same operation the page's own form uses.
   *
   * :param args: The validated, visitor-confirmed arguments.
   * :return: The collection code, or {ok: false, reason} when the site refuses.
   */
  static confirmReservations(args) {
    return App.page.confirmReservations(args);
  }

  /**
   * Describe the irreversible repair café booking.
   *
   * :return: The action definition.
   */
  static bookSlotAction() {
    return {
      name: "book_repair_slot",
      description: "Book one place at a repair café session. First ask what item the visitor is bringing and their name. Sessions and places left are in website_get_shed_state; a volunteer looks at the item on the day, so the site does not check it. In the turn you call it, first call website_get_shed_state and wait for its result: this needs its current version, and results from earlier turns are not kept. The browser asks the visitor to confirm. The site refuses a stale expectedVersion and a full session. Returns the booking code. No payment is taken.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["sessionId", "itemDescription", "visitorName", "expectedVersion"],
        properties: {
          sessionId: {
            type: "string",
            maxLength: 30,
            description: "Session id from website_get_shed_state, such as session-2026-12-19.",
          },
          itemDescription: {
            type: "string",
            maxLength: 300,
            description: "The broken item the visitor is bringing, in their words. The site checks its length.",
          },
          visitorName: {
            type: "string",
            maxLength: 100,
            description: "The name the visitor gave.",
          },
          expectedVersion: {
            type: "integer",
            minimum: 0,
            description: "The latest state version in this turn, from website_get_shed_state.",
          },
        },
      },
      execute: SiteActions.bookSlot,
    };
  }

  /**
   * Book the slot through the same operation the page's own form uses.
   *
   * :param args: The validated, visitor-confirmed arguments.
   * :return: The booking code, or {ok: false, reason} when the site refuses.
   */
  static bookSlot(args) {
    return App.page.bookRepairSlot(args);
  }

  /**
   * Describe the irreversible cancellation of one of this tab's own bookings.
   *
   * :return: The action definition.
   */
  static cancelBookingAction() {
    return {
      name: "cancel_shed_booking",
      description: "Cancel one of this tab's own bookings: a repair café slot or a tool reservation. Ask for its code and the name it was made with; both are in myBookings in website_get_shed_state. In the turn you call it, first call website_get_shed_state and wait for its result: this needs its current version, and results from earlier turns are not kept. The browser asks the visitor to confirm. The site refuses a code and name that match no booking on this page, and a stale expectedVersion. Returns the cancelled code.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["code", "visitorName", "expectedVersion"],
        properties: {
          code: {
            type: "string",
            maxLength: 12,
            description: "The booking code, such as RC-1001 or TL-1002.",
          },
          visitorName: {
            type: "string",
            maxLength: 100,
            description: "The name the booking was made with.",
          },
          expectedVersion: {
            type: "integer",
            minimum: 0,
            description: "The latest state version in this turn, from website_get_shed_state.",
          },
        },
      },
      execute: SiteActions.cancelBooking,
    };
  }

  /**
   * Cancel the booking through the same operation the page's own form uses.
   *
   * :param args: The validated, visitor-confirmed arguments.
   * :return: The cancelled code, or {ok: false, reason} when the site refuses.
   */
  static cancelBooking(args) {
    return App.page.cancelBooking(args);
  }
}

// The runtime calls the module's registerActions export.
export const registerActions = SiteActions.registerActions;
