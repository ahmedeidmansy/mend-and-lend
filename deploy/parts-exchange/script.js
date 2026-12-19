// The Kettlebridge Parts Exchange page: the shelves of donated spare parts.
// The page and the assistant (site-actions.js) call the same methods on App.page.

/**
 * Runs the Parts Exchange page and keeps its state in page memory.
 * The data below is fictional demonstration data: Kettlebridge does not exist.
 */
export class App {
  /**
   * The donated parts on the shelves. All are free to take.
   */
  static PARTS = [
    { id: "patch-kit", name: "Puncture patch kit", category: "Bikes", condition: "New, unopened", quantity: 4, shelf: "A1" },
    { id: "inner-tube-700c", name: "700c inner tube", category: "Bikes", condition: "Used, holds air", quantity: 2, shelf: "A1" },
    { id: "zip-pull", name: "Replacement zip pulls (assorted)", category: "Clothing", condition: "New", quantity: 9, shelf: "B3" },
    { id: "thread-spool", name: "Polyester thread, navy", category: "Clothing", condition: "New", quantity: 5, shelf: "B3" },
    { id: "tap-washer", name: "1/2 inch tap washers", category: "Plumbing", condition: "New", quantity: 12, shelf: "C2" },
    { id: "chair-bolts", name: "M6 furniture bolts and dowels", category: "Furniture", condition: "Used, sorted", quantity: 20, shelf: "C4" },
    { id: "kettle-element", name: "Kettle element (standard)", category: "Electrical", condition: "Untested", quantity: 1, shelf: "D1" },
    { id: "hinge-pair", name: "Cabinet hinges (pair)", category: "Furniture", condition: "Used, good", quantity: 6, shelf: "C4" },
    { id: "drawer-runner", name: "Drawer runners 400 mm (pair)", category: "Furniture", condition: "Used", quantity: 3, shelf: "C5" },
    { id: "plug-13a", name: "13A plugs", category: "Electrical", condition: "New", quantity: 7, shelf: "D2" },
    { id: "sandpaper-mixed", name: "Sandpaper sheets, mixed grit", category: "Decorating", condition: "New", quantity: 15, shelf: "E1" },
    { id: "wood-glue", name: "Wood glue 250 ml", category: "Decorating", condition: "New, in date", quantity: 4, shelf: "E2" },
  ];

  /**
   * Facts about the site, rendered into the page and returned by the state read.
   */
  static FACTS = {
    name: "Kettlebridge Parts Exchange",
    strapline: "Donated spare parts, free to take",
    address: "The Old Sorting Office, 14 Foundry Lane, Kettlebridge KB4 1RH",
    hours: "Wednesday and Saturday, 09:30-13:00",
    phone: "01632 960 217",
    email: "hello@kettlebridgeparts.example",
    note: "All parts are donated by neighbours and free to take. First come, first served: we cannot reserve or post parts.",
    donations: "Bring clean, working donations during opening hours.",
    partner: {
      name: "Mend & Lend",
      url: "https://mend-and-lend-kettlebridge.netlify.app/",
      note: "Kettlebridge's repair café and tool library",
    },
  };

  /**
   * The page object that the page and site-actions.js share. Set once below.
   */
  static page = null;

  /**
   * A fixed clock for tests, or null for the real clock.
   */
  static fixedNow = null;

  /**
   * Return the current time, or the fixed test clock when one is set.
   *
   * :return: The current date and time.
   */
  static now() {
    return App.fixedNow === null ? new Date() : new Date(App.fixedNow);
  }

  /**
   * Format a date as YYYY-MM-DD in local time.
   *
   * :param d: The date.
   * :return: The ISO date string.
   */
  static isoDate(d) {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  /**
   * Format a date as the page shows it, such as "Wed, Dec 16, 2026".
   *
   * :param d: The date.
   * :return: The readable date.
   */
  static labelDate(d) {
    return d.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  }

  /**
   * Read the page's data for the assistant: today's date, the shelves and the facts.
   *
   * :return: The state as plain JSON.
   */
  getState() {
    const now = App.now();
    return {
      today: { date: App.isoDate(now), label: App.labelDate(now) },
      parts: App.PARTS.map((part) => ({ ...part })),
      facts: {
        name: App.FACTS.name,
        strapline: App.FACTS.strapline,
        address: App.FACTS.address,
        hours: App.FACTS.hours,
        phone: App.FACTS.phone,
        email: App.FACTS.email,
        note: App.FACTS.note,
        donations: App.FACTS.donations,
        partner: { ...App.FACTS.partner },
      },
      rules: {
        hold: "Parts cannot be reserved or posted: first come, first served.",
        donations: "Donations are taken in person during opening hours only.",
      },
    };
  }

  /**
   * Create an element with optional text and class.
   *
   * :param tag: The tag name.
   * :param text: The text, or undefined for none.
   * :param className: The class, or undefined for none.
   * :return: The new element.
   */
  static element(tag, text, className) {
    const node = document.createElement(tag);
    if (text !== undefined) {
      node.textContent = text;
    }
    if (className) {
      node.className = className;
    }
    return node;
  }

  /**
   * Fill the fact spans and the shelves. Runs once; nothing on this page changes.
   */
  render() {
    if (typeof document === "undefined" || document.querySelector("#parts-list") === null) {
      return;
    }
    document.querySelector("#site-address").textContent = App.FACTS.address;
    document.querySelector("#site-hours").textContent = App.FACTS.hours;
    document.querySelector("#site-note").textContent = App.FACTS.note;
    document.querySelector("#site-phone").textContent = App.FACTS.phone;
    document.querySelector("#site-email").textContent = App.FACTS.email;
    const link = document.querySelector("#partner-link");
    link.href = App.FACTS.partner.url;
    link.textContent = App.FACTS.partner.name;
    document.querySelector("#partner-note").textContent = App.FACTS.partner.note;
    const list = document.querySelector("#parts-list");
    list.replaceChildren();
    for (const part of App.PARTS) {
      const card = App.element("article", undefined, "card part-card");
      card.append(
        App.element("h3", part.name),
        App.element("p", `${part.category} · shelf ${part.shelf}`),
        App.element("p", `${part.condition} · ${part.quantity} available`, "availability"),
      );
      list.append(card);
    }
  }

  /**
   * Render the page.
   */
  start() {
    this.render();
  }
}

// Start only on the site's page. The action bridge (bridge/bridge-actions.js) imports this
// file for the catalog, in a frame that has none of the page's elements.
if (typeof document !== "undefined" && document.querySelector("#parts-list") !== null) {
  App.page = new App();
  App.page.start();
}
