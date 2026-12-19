// Mend & Lend's page: the tool library, the repair café sessions, the repair guides,
// the reservation list and this tab's bookings. The page's own buttons and forms, and
// the assistant (site-actions.js and site.js), call the same methods on App.page, so
// both follow one set of rules.

/**
 * Runs the Mend & Lend page and keeps its state in page memory.
 *
 * One instance, App.page, exists per page. Its operations check their whole input
 * first, refuse by returning {ok: false, reason, field} and change nothing then. Focus
 * moves and form resets stay in the page's own handlers, so the assistant never moves
 * focus or erases what the visitor typed.
 *
 * The data below is fictional demonstration data: Kettlebridge does not exist.
 */
export class App {
  /**
   * The tool library's catalog. `quantity` is how many of the tool the library owns.
   * This is the data the assistant reads.
   */
  static TOOLS = [
    { id: "cordless-drill", name: "Cordless drill", category: "Power tools", blurb: "18V drill/driver with a set of bits", quantity: 3 },
    { id: "orbital-sander", name: "Orbital sander", category: "Power tools", blurb: "Random orbital sander with discs", quantity: 2 },
    { id: "sewing-machine", name: "Sewing machine", category: "Textiles", blurb: "Domestic machine with bobbins and needles", quantity: 2 },
    { id: "soldering-station", name: "Soldering station", category: "Electronics", blurb: "Temperature-controlled iron with stand", quantity: 1 },
    { id: "heat-gun", name: "Heat gun", category: "Power tools", blurb: "Two-speed hot air tool", quantity: 1 },
    { id: "tile-cutter", name: "Tile cutter", category: "Tiling", blurb: "Manual score-and-snap cutter, 400 mm", quantity: 1 },
    { id: "step-ladder", name: "3-step ladder", category: "Access", blurb: "Folding steel steps with platform", quantity: 2 },
    { id: "bike-stand", name: "Bike work stand", category: "Bikes", blurb: "Clamp stand for repairs and tuning", quantity: 1 },
    { id: "rotary-tool", name: "Rotary multi-tool", category: "Power tools", blurb: "Compact rotary tool with 40 accessories", quantity: 2 },
    { id: "pressure-washer", name: "Pressure washer", category: "Outdoor", blurb: "1400 W washer with patio head", quantity: 1 },
  ];

  /**
   * The repair guides the café keeps. `tools` are tool ids from TOOLS the library can
   * lend; `parts` names what the Kettlebridge Parts Exchange may have.
   */
  static GUIDES = [
    {
      id: "guide-wobbly-chair",
      title: "Fix a wobbly wooden chair",
      summary: "Re-glue loose joints and re-fit the bolts so the chair stops rocking.",
      difficulty: "Medium",
      minutes: 45,
      tools: ["cordless-drill"],
      parts: [{ id: "chair-bolts", name: "M6 furniture bolts and dowels" }],
      steps: [
        "Turn the chair upside down on a blanket and find which joints move.",
        "Number the legs with masking tape so each one goes back in the same place.",
        "Loosen the bolts, pull the loose joints apart and scrape off old glue.",
        "Work wood glue into the dowels and sockets, re-fit the joints and tighten the bolts in turn.",
        "Wipe off squeezed-out glue with a damp cloth and clamp or strap the chair for 24 hours.",
        "Replace any bolt that spins freely with a new M6 furniture bolt.",
      ],
      safety: "Keep fingers clear of the drill bit and wear eye protection when drilling.",
    },
    {
      id: "guide-bike-puncture",
      title: "Patch a bike puncture",
      summary: "Find the hole in the inner tube and seal it with a patch kit.",
      difficulty: "Easy",
      minutes: 30,
      tools: ["bike-stand"],
      parts: [{ id: "patch-kit", name: "Puncture patch kit" }, { id: "inner-tube-700c", name: "700c inner tube" }],
      steps: [
        "Take the wheel off and lever one side of the tyre out of the rim with tyre levers.",
        "Pull out the inner tube, pump a little air in and listen, or pass it through water, to find the hole.",
        "Check the inside of the tyre for the thorn or glass that caused it and remove it.",
        "Roughen the tube around the hole, spread a thin layer of vulcanising fluid and wait five minutes.",
        "Press the patch on firmly for a minute, dust it with chalk and refit the tube with a little air.",
        "Seat the tyre back on the rim, inflate to the pressure on the tyre wall and check it seats evenly.",
      ],
      safety: "Let the vulcanising fluid flash off before the patch goes on, away from flames.",
    },
    {
      id: "guide-zip-pull",
      title: "Replace a broken zip pull",
      summary: "Fit a new pull tab so a jacket or bag zip opens and closes again.",
      difficulty: "Easy",
      minutes: 15,
      tools: [],
      parts: [{ id: "zip-pull", name: "Replacement zip pull" }],
      steps: [
        "Check the slider itself still works: run it up and down the teeth by hand.",
        "Hook the new pull through the eye of the slider with a pair of household pliers.",
        "If the eye is bent closed, open it a fraction with the pliers first.",
        "Close the pull's clasp so it cannot work loose.",
        "Run the zip up and down five times to settle it.",
      ],
      safety: "Mind the plier jaws on fabric; work over a table so small parts are not lost.",
    },
    {
      id: "guide-torn-seam",
      title: "Mend a torn jacket seam",
      summary: "Re-stitch a seam that has split along its original line.",
      difficulty: "Medium",
      minutes: 40,
      tools: ["sewing-machine"],
      parts: [{ id: "thread-spool", name: "Matching polyester thread" }],
      steps: [
        "Turn the jacket inside out and trim loose threads from the split seam.",
        "Pin the two edges together along the original seam line, right sides facing.",
        "Thread the machine with matching polyester thread and set a straight stitch, 2.5 mm.",
        "Stitch along the old line, starting 2 cm before the split and ending 2 cm past it, back-tacking both ends.",
        "Press the seam flat with an iron on the fabric's setting.",
      ],
      safety: "Keep fingers behind the presser foot and unplug the machine to re-thread.",
    },
    {
      id: "guide-kettle-descale",
      title: "Descale a kettle",
      summary: "Clear limescale with vinegar so the kettle boils quickly and quietly again.",
      difficulty: "Easy",
      minutes: 25,
      tools: [],
      parts: [],
      steps: [
        "Unplug the kettle and let it cool.",
        "Fill it halfway with equal parts white vinegar and water.",
        "Boil once, then leave the mixture to stand for 20 minutes.",
        "Pour it away, wipe loose scale from the element with a soft cloth.",
        "Boil two full kettles of fresh water, discarding each, before the next cup of tea.",
      ],
      safety: "Never immerse the kettle base in water and keep the vinegar mix away from eyes.",
    },
    {
      id: "guide-tap-washer",
      title: "Stop a dripping tap",
      summary: "Fit a new washer to a compression tap that drips when closed.",
      difficulty: "Medium",
      minutes: 35,
      tools: [],
      parts: [{ id: "tap-washer", name: "1/2 inch tap washer" }],
      steps: [
        "Turn off the water at the isolation valve or stopcock and open the tap to drain it.",
        "Prise off the cap, undo the screw and lift off the tap head.",
        "Unscrew the valve with an adjustable spanner, protecting chrome with a cloth.",
        "Prise the old washer off the valve seat and press the new one on.",
        "Reassemble in reverse, turn the water back on slowly and check for drips.",
      ],
      safety: "Turn the water off before any spanner work and support the tap body so pipes are not twisted.",
    },
  ];

  /**
   * Facts about the site, rendered into the page and returned by the state read, so
   * both always agree.
   */
  static FACTS = {
    name: "Mend & Lend",
    strapline: "Kettlebridge's repair café and tool library",
    address: "Unit 3, The Mill Yard, Kettlebridge KB4 2QP",
    hours: "Tuesday, Thursday and Saturday, 10:00-14:00",
    cafe: "Repair café every Saturday 10:00-14:00: bring a broken item and a volunteer fixer helps you repair it. Free; donations welcome.",
    loans: "Tool loans are free for Kettlebridge residents for up to 7 days. Reserve online, then collect in person with proof of address.",
    phone: "01632 960 555",
    email: "hello@mendandlend.example",
    partner: {
      name: "Kettlebridge Parts Exchange",
      url: "https://kettlebridge-parts-library.netlify.app/",
      note: "donated spare parts, free to take",
    },
  };

  /**
   * Weekdays the library opens: Tuesday, Thursday and Saturday.
   */
  static OPEN_WEEKDAYS = [2, 4, 6];

  /**
   * Weekday of the repair café: Saturday.
   */
  static CAFE_WEEKDAY = 6;

  /**
   * Places at one repair café session.
   */
  static CAFE_CAPACITY = 6;

  /**
   * The most tools one visitor can have on their reservation list.
   */
  static MAX_BASKET = 3;

  /**
   * The page object that the page, site-actions.js and site.js share. Set once below.
   */
  static page = null;

  /**
   * A fixed clock for tests, as a date-time string such as "2026-12-16T10:00:00", or
   * null for the real clock.
   */
  static fixedNow = null;

  /**
   * Start the page's state: an empty reservation list, no bookings, version 0.
   */
  constructor() {
    // Reservation list lines: {toolId, day (YYYY-MM-DD)}, at most MAX_BASKET.
    this.basket = [];
    // Goes up on every state change, so an irreversible call never uses state the
    // visitor did not see.
    this.version = 0;
    // This tab's own bookings: tool reservations and repair café slots, with codes.
    this.bookings = [];
    // Tool days this tab reserved, "toolId|YYYY-MM-DD" -> count, added to availability.
    this.myReserved = new Map();
    // Repair café places this tab booked, session id -> count.
    this.mySessionBooked = new Map();
    // Booking code sequence for this tab.
    this.seq = 1000;
  }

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
   * Format a date as the page shows it, such as "Sat, Dec 19, 2026".
   *
   * :param d: The date.
   * :return: The readable date.
   */
  static labelDate(d) {
    return d.toLocaleDateString("en-US", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  }

  /**
   * The next open days, today included when the library opens today.
   *
   * :param count: How many open days to list.
   * :return: The days, each {date: "YYYY-MM-DD", label: "Sat, Dec 19, 2026"}.
   */
  openDays(count = 4) {
    const days = [];
    const d = App.now();
    for (let i = 0; days.length < count && i < 21; i += 1) {
      const day = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
      if (App.OPEN_WEEKDAYS.includes(day.getDay())) {
        days.push({ date: App.isoDate(day), label: App.labelDate(day) });
      }
    }
    return days;
  }

  /**
   * The next repair café sessions, with the places left after everyone's bookings.
   *
   * :param count: How many sessions to list.
   * :return: The sessions, each with id, date, label, start, end, capacity and placesLeft.
   */
  sessions(count = 4) {
    const found = [];
    const d = App.now();
    for (let i = 0; found.length < count && i < 35; i += 1) {
      const day = new Date(d.getFullYear(), d.getMonth(), d.getDate() + i);
      if (day.getDay() === App.CAFE_WEEKDAY) {
        const iso = App.isoDate(day);
        const id = `session-${iso}`;
        const booked = this.sessionBookedCount(found.length) + (this.mySessionBooked.get(id) || 0);
        found.push({
          id: id,
          date: iso,
          label: App.labelDate(day),
          start: "10:00",
          end: "14:00",
          capacity: App.CAFE_CAPACITY,
          placesLeft: App.CAFE_CAPACITY - booked,
        });
      }
    }
    return found;
  }

  /**
   * Other visitors' bookings at one session, by its position in the list: fictional
   * steady demand so later sessions look quieter, as a real café's would.
   *
   * :param index: The session's position in the sessions list.
   * :return: How many places other visitors hold.
   */
  sessionBookedCount(index) {
    return [4, 2, 5, 1][index % 4];
  }

  /**
   * Other visitors' reservations of one tool on one open day: fictional steady demand.
   *
   * :param toolIndex: The tool's position in TOOLS.
   * :param dayIndex: The day's position in the open-days list.
   * :return: How many of the tool other visitors hold for that day.
   */
  reservedCount(toolIndex, dayIndex) {
    return (toolIndex + dayIndex * 2) % 5 === 0 ? 1 : 0;
  }

  /**
   * Find a tool by id.
   *
   * :param id: The tool id.
   * :return: The tool and its index, or null.
   */
  static findTool(id) {
    for (let i = 0; i < App.TOOLS.length; i += 1) {
      if (App.TOOLS[i].id === id) {
        return { tool: App.TOOLS[i], index: i };
      }
    }
    return null;
  }

  /**
   * Find a repair guide by id.
   *
   * :param id: The guide id.
   * :return: The guide, or null.
   */
  static findGuide(id) {
    for (const guide of App.GUIDES) {
      if (guide.id === id) {
        return guide;
      }
    }
    return null;
  }

  /**
   * How many of one tool are free on one open day, counting everyone's reservations.
   *
   * :param toolId: The tool id.
   * :param date: The day, YYYY-MM-DD.
   * :return: The number free, or null for an unknown tool or a closed day.
   */
  freeOn(toolId, date) {
    const found = App.findTool(toolId);
    if (found === null) {
      return null;
    }
    const days = this.openDays(4);
    const dayIndex = days.findIndex((d) => d.date === date);
    if (dayIndex === -1) {
      return null;
    }
    const mine = this.myReserved.get(`${toolId}|${date}`) || 0;
    return found.tool.quantity - this.reservedCount(found.index, dayIndex) - mine;
  }

  /**
   * List the tool ids, for the assistant's action schemas.
   *
   * :return: The ids in catalog order.
   */
  catalogIds() {
    return App.TOOLS.map((tool) => tool.id);
  }

  /**
   * List the guide ids, for the assistant's action schemas.
   *
   * :return: The ids in guide order.
   */
  guideIds() {
    return App.GUIDES.map((guide) => guide.id);
  }

  /**
   * List the current session ids.
   *
   * :return: The ids, soonest first.
   */
  sessionIds() {
    return this.sessions().map((session) => session.id);
  }

  /**
   * Build a refusal: nothing changed, and the reason says what to fix.
   *
   * :param reason: The message for the visitor.
   * :param field: The input the message is about.
   * :return: The refusal.
   */
  static refusal(reason, field) {
    return { ok: false, reason: reason, field: field };
  }

  /**
   * Check a visitor's name.
   *
   * :param name: The name as given.
   * :return: A refusal, or null when the name is usable.
   */
  static nameProblem(name) {
    const trimmed = String(name || "").trim();
    if (trimmed.length < 2) {
      return App.refusal("Please give your name, so we can hold the booking for you.", "visitorName");
    }
    if (trimmed.length > 80) {
      return App.refusal("That name is longer than 80 letters.", "visitorName");
    }
    return null;
  }

  /**
   * Check the state version an irreversible call was made against.
   *
   * :param expectedVersion: The version the caller last saw.
   * :return: A refusal, or null when the version matches.
   */
  versionProblem(expectedVersion) {
    if (expectedVersion !== this.version) {
      return App.refusal("The page changed since you last saw it. Read the current state and try again.", "expectedVersion");
    }
    return null;
  }

  /**
   * Read one repair guide in full.
   *
   * :param id: The guide id.
   * :return: The guide with its tool and part names, or a refusal.
   */
  getGuide(id) {
    const guide = App.findGuide(id);
    if (guide === null) {
      return App.refusal(`There is no guide "${id}". The guide list is in the state read.`, "id");
    }
    return {
      id: guide.id,
      title: guide.title,
      summary: guide.summary,
      difficulty: guide.difficulty,
      minutes: guide.minutes,
      steps: [...guide.steps],
      safety: guide.safety,
      tools: guide.tools.map((toolId) => ({ id: toolId, name: App.findTool(toolId).tool.name })),
      parts: guide.parts.map((part) => ({ ...part })),
    };
  }

  /**
   * Set the whole reservation list at once; the visitor can change it again until they
   * confirm. Checks every line before changing any.
   *
   * :param lines: The new list: [{toolId, day}], one line per tool, at most MAX_BASKET.
   * :return: {ok: true, basket, version} or a refusal.
   */
  setReservations(lines) {
    if (!Array.isArray(lines) || lines.length < 1) {
      return App.refusal("Give at least one tool and day to reserve.", "lines");
    }
    if (lines.length > App.MAX_BASKET) {
      return App.refusal(`You can reserve at most ${App.MAX_BASKET} tools at once.`, "lines");
    }
    const days = this.openDays(4).map((d) => d.date);
    const seen = new Set();
    const clean = [];
    for (const line of lines) {
      const found = App.findTool(line.toolId);
      if (found === null) {
        return App.refusal(`There is no tool "${line.toolId}". The catalog is in the state read.`, "toolId");
      }
      if (!days.includes(line.day)) {
        return App.refusal(`The library is not open on ${line.day}. Pick one of the open days: ${days.join(", ")}.`, "day");
      }
      if (seen.has(line.toolId)) {
        return App.refusal(`${found.tool.name} is on the list twice. One line per tool.`, "toolId");
      }
      if (this.freeOn(line.toolId, line.day) < 1) {
        return App.refusal(`No ${found.tool.name} is free on ${line.day}. Pick another day or tool.`, "day");
      }
      seen.add(line.toolId);
      clean.push({ toolId: line.toolId, day: line.day });
    }
    this.basket = clean;
    this.version += 1;
    this.render();
    return { ok: true, basket: this.basketState(), version: this.version };
  }

  /**
   * The reservation list as the state read returns it, with readable names.
   *
   * :return: The list, with a line per tool.
   */
  basketState() {
    const days = this.openDays(4);
    return {
      lines: this.basket.map((line) => ({
        toolId: line.toolId,
        tool: App.findTool(line.toolId).tool.name,
        day: line.day,
        dayLabel: (days.find((d) => d.date === line.day) || {}).label || line.day,
      })),
      max: App.MAX_BASKET,
    };
  }

  /**
   * The read-only check for confirming the reservation list: the same check
   * confirmReservations runs first, so the confirmation dialog shows what would happen.
   *
   * :param args: {visitorName, expectedVersion}.
   * :return: {ok: true, lines, name} or a refusal.
   */
  checkConfirmReservations(args) {
    if (this.basket.length === 0) {
      return App.refusal("The reservation list is empty. Add a tool and day first.", "lines");
    }
    const nameIssue = App.nameProblem(args.visitorName);
    if (nameIssue !== null) {
      return nameIssue;
    }
    const versionIssue = this.versionProblem(args.expectedVersion);
    if (versionIssue !== null) {
      return versionIssue;
    }
    for (const line of this.basket) {
      if (this.freeOn(line.toolId, line.day) < 1) {
        return App.refusal(`No ${App.findTool(line.toolId).tool.name} is free on ${line.day} any more. Change that line.`, "day");
      }
    }
    return {
      ok: true,
      lines: this.basketState().lines,
      name: String(args.visitorName).trim(),
    };
  }

  /**
   * Confirm the whole reservation list: the tools are then held for collection.
   *
   * :param args: {visitorName, expectedVersion}.
   * :return: {ok: true, code, summary} or a refusal.
   */
  confirmReservations(args) {
    const check = this.checkConfirmReservations(args);
    if (!check.ok) {
      return check;
    }
    this.seq += 1;
    const code = `TL-${this.seq}`;
    for (const line of this.basket) {
      const key = `${line.toolId}|${line.day}`;
      this.myReserved.set(key, (this.myReserved.get(key) || 0) + 1);
    }
    const booking = {
      code: code,
      kind: "tool reservation",
      lines: check.lines,
      name: check.name,
      status: "confirmed",
      summary: `${check.lines.map((line) => `${line.tool} on ${line.dayLabel}`).join("; ")} for ${check.name}`,
    };
    this.bookings.push(booking);
    this.basket = [];
    this.version += 1;
    this.render();
    return {
      ok: true,
      code: code,
      summary: booking.summary,
      collect: `Collect from ${App.FACTS.address} during opening hours with proof of address.`,
    };
  }

  /**
   * The read-only check for booking a repair café slot: the same check bookRepairSlot
   * runs first, so the confirmation dialog shows what would happen.
   *
   * :param args: {sessionId, itemDescription, visitorName, expectedVersion}.
   * :return: {ok: true, session, item, name} or a refusal.
   */
  checkBookSlot(args) {
    const session = this.sessions().find((s) => s.id === args.sessionId);
    if (!session) {
      return App.refusal(`There is no session "${args.sessionId}". The sessions are in the state read.`, "sessionId");
    }
    const item = String(args.itemDescription || "").trim();
    if (item.length < 3) {
      return App.refusal("Say what item you are bringing, such as 'a toaster that won't heat'.", "itemDescription");
    }
    if (item.length > 140) {
      return App.refusal("Describe the item in 140 letters or fewer.", "itemDescription");
    }
    const nameIssue = App.nameProblem(args.visitorName);
    if (nameIssue !== null) {
      return nameIssue;
    }
    const versionIssue = this.versionProblem(args.expectedVersion);
    if (versionIssue !== null) {
      return versionIssue;
    }
    if (session.placesLeft < 1) {
      return App.refusal(`The session on ${session.label} is full. Pick a later one.`, "sessionId");
    }
    return { ok: true, session: session, item: item, name: String(args.visitorName).trim() };
  }

  /**
   * Book one place at a repair café session.
   *
   * :param args: {sessionId, itemDescription, visitorName, expectedVersion}.
   * :return: {ok: true, code, summary} or a refusal.
   */
  bookRepairSlot(args) {
    const check = this.checkBookSlot(args);
    if (!check.ok) {
      return check;
    }
    this.seq += 1;
    const code = `RC-${this.seq}`;
    this.mySessionBooked.set(check.session.id, (this.mySessionBooked.get(check.session.id) || 0) + 1);
    const booking = {
      code: code,
      kind: "repair café slot",
      sessionId: check.session.id,
      sessionLabel: `${check.session.label}, ${check.session.start}-${check.session.end}`,
      item: check.item,
      name: check.name,
      status: "confirmed",
      summary: `${check.session.label} ${check.session.start}-${check.session.end}, ${check.item}, for ${check.name}`,
    };
    this.bookings.push(booking);
    this.version += 1;
    this.render();
    return {
      ok: true,
      code: code,
      summary: booking.summary,
      bring: `Bring ${check.item} to ${App.FACTS.address} on ${check.session.label} between ${check.session.start} and ${check.session.end}.`,
    };
  }

  /**
   * Find one of this tab's own bookings by code and name.
   *
   * :param code: The booking code, such as "RC-1001".
   * :param name: The name the booking was made with.
   * :return: The booking, or null.
   */
  findBooking(code, name) {
    const wantedCode = String(code || "").trim().toUpperCase();
    const wantedName = String(name || "").trim().toLowerCase();
    for (const booking of this.bookings) {
      if (booking.code.toUpperCase() === wantedCode && booking.name.toLowerCase() === wantedName) {
        return booking;
      }
    }
    return null;
  }

  /**
   * The read-only check for cancelling: the same check cancelBooking runs first.
   *
   * :param args: {code, visitorName, expectedVersion}.
   * :return: {ok: true, booking} or a refusal.
   */
  checkCancel(args) {
    const nameIssue = App.nameProblem(args.visitorName);
    if (nameIssue !== null) {
      return nameIssue;
    }
    const versionIssue = this.versionProblem(args.expectedVersion);
    if (versionIssue !== null) {
      return versionIssue;
    }
    const booking = this.findBooking(args.code, args.visitorName);
    if (booking === null) {
      return App.refusal("No booking on this page matches that code and name.", "code");
    }
    if (booking.status === "cancelled") {
      return App.refusal(`Booking ${booking.code} is already cancelled.`, "code");
    }
    return { ok: true, booking: booking };
  }

  /**
   * Cancel one of this tab's own bookings, freeing the place or tools.
   *
   * :param args: {code, visitorName, expectedVersion}.
   * :return: {ok: true, code, summary} or a refusal.
   */
  cancelBooking(args) {
    const check = this.checkCancel(args);
    if (!check.ok) {
      return check;
    }
    const booking = check.booking;
    booking.status = "cancelled";
    if (booking.kind === "repair café slot") {
      this.mySessionBooked.set(booking.sessionId, this.mySessionBooked.get(booking.sessionId) - 1);
    } else {
      for (const line of booking.lines) {
        const key = `${line.toolId}|${line.day}`;
        this.myReserved.set(key, this.myReserved.get(key) - 1);
      }
    }
    this.version += 1;
    this.render();
    return { ok: true, code: booking.code, summary: `Cancelled: ${booking.summary}` };
  }

  /**
   * Read the page's data and state for the assistant: today's date, the open days, the
   * tool catalog with per-day availability, the repair café sessions with places left,
   * the guide list, the reservation list with its version, this tab's own bookings and
   * the page's facts with the Parts Exchange link.
   *
   * Other visitors' bookings stay private: only counts are returned.
   *
   * :return: The state as plain JSON, with copies rather than live objects.
   */
  getState() {
    const now = App.now();
    const days = this.openDays(4);
    return {
      today: { date: App.isoDate(now), label: App.labelDate(now) },
      version: this.version,
      openDays: days,
      tools: App.TOOLS.map((tool, index) => ({
        id: tool.id,
        name: tool.name,
        category: tool.category,
        blurb: tool.blurb,
        quantity: tool.quantity,
        availability: days.map((day, dayIndex) => ({
          date: day.date,
          label: day.label,
          free: tool.quantity - this.reservedCount(index, dayIndex) - (this.myReserved.get(`${tool.id}|${day.date}`) || 0),
        })),
      })),
      sessions: this.sessions(),
      guides: App.GUIDES.map((guide) => ({
        id: guide.id,
        title: guide.title,
        summary: guide.summary,
        difficulty: guide.difficulty,
        minutes: guide.minutes,
        tools: guide.tools.map((toolId) => App.findTool(toolId).tool.name),
        parts: guide.parts.map((part) => part.name),
      })),
      basket: { ...this.basketState(), version: this.version },
      myBookings: this.bookings.map((booking) => ({
        code: booking.code,
        kind: booking.kind,
        summary: booking.summary,
        status: booking.status,
      })),
      facts: {
        name: App.FACTS.name,
        strapline: App.FACTS.strapline,
        address: App.FACTS.address,
        hours: App.FACTS.hours,
        cafe: App.FACTS.cafe,
        loans: App.FACTS.loans,
        phone: App.FACTS.phone,
        email: App.FACTS.email,
        partner: { ...App.FACTS.partner },
      },
      rules: {
        maxReservationTools: App.MAX_BASKET,
        loanLength: "Tools are lent for up to 7 days.",
        cancellation: "Cancel a booking any time before the session or pickup day.",
        noDelivery: "We cannot deliver or post tools or parts.",
        otherVisitors: "Only your own bookings, made on this page, can be looked up or cancelled here.",
      },
    };
  }

  /**
   * Re-render the dynamic panels after a state change. The assistant calls operations
   * while the visitor may be anywhere on the page, so this never moves focus. In a
   * context with no page (the action bridge, Node tests), there is nothing to render.
   */
  render() {
    if (typeof document === "undefined" || document.querySelector("#tools-list") === null) {
      return;
    }
    this.renderFacts();
    this.renderSessions();
    this.renderTools();
    this.renderGuides();
    this.renderBasket();
    this.renderBookings();
  }

  /**
   * Create an element with optional text and class. textContent keeps visitor input as data.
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
   * Fill the fact spans from FACTS, so the page and the state read agree.
   */
  renderFacts() {
    document.querySelector("#site-address").textContent = App.FACTS.address;
    document.querySelector("#site-hours").textContent = App.FACTS.hours;
    document.querySelector("#cafe-note").textContent = App.FACTS.cafe;
    document.querySelector("#loan-note").textContent = App.FACTS.loans;
    document.querySelector("#site-phone").textContent = App.FACTS.phone;
    document.querySelector("#site-email").textContent = App.FACTS.email;
    const link = document.querySelector("#partner-link");
    link.href = App.FACTS.partner.url;
    link.textContent = App.FACTS.partner.name;
    document.querySelector("#partner-note").textContent = App.FACTS.partner.note;
  }

  /**
   * Fill an option element.
   *
   * :param value: The option's value.
   * :param text: The option's text.
   * :return: The new option.
   */
  static option(value, text) {
    const node = document.createElement("option");
    node.value = value;
    node.textContent = text;
    return node;
  }

  /**
   * Render the repair café sessions and the session select.
   */
  renderSessions() {
    const list = document.querySelector("#sessions-list");
    const select = document.querySelector("#session-select");
    const sessions = this.sessions();
    list.replaceChildren();
    select.replaceChildren();
    for (const session of sessions) {
      const card = App.element("article", undefined, "card session-card");
      card.append(
        App.element("h3", `Repair café - ${session.label}`),
        App.element("p", `${session.start}-${session.end} at ${App.FACTS.address}`),
        App.element("p", session.placesLeft === 0 ? "Fully booked" : `${session.placesLeft} of ${session.capacity} places left`, session.placesLeft === 0 ? "full" : "places"),
      );
      list.append(card);
      select.append(App.option(session.id, `${session.label}, ${session.start}-${session.end} (${session.placesLeft} places left)`));
    }
  }

  /**
   * Render the tool catalog and the tool and day selects.
   */
  renderTools() {
    const list = document.querySelector("#tools-list");
    const toolSelect = document.querySelector("#tool-select");
    const daySelect = document.querySelector("#day-select");
    const days = this.openDays(4);
    list.replaceChildren();
    toolSelect.replaceChildren();
    daySelect.replaceChildren();
    const state = this.getState();
    for (const tool of state.tools) {
      const card = App.element("article", undefined, "card tool-card");
      const availability = tool.availability.map((a) => `${a.label}: ${a.free} free`).join(" · ");
      card.append(
        App.element("h3", tool.name),
        App.element("p", tool.blurb),
        App.element("p", availability, "availability"),
      );
      list.append(card);
      toolSelect.append(App.option(tool.id, tool.name));
    }
    for (const day of days) {
      daySelect.append(App.option(day.date, day.label));
    }
  }

  /**
   * Render the repair guides.
   */
  renderGuides() {
    const list = document.querySelector("#guides-list");
    list.replaceChildren();
    for (const guide of App.GUIDES) {
      const card = App.element("article", undefined, "card guide-card");
      const tools = guide.tools.map((toolId) => App.findTool(toolId).tool.name);
      const needs = [...tools, ...guide.parts.map((part) => part.name)];
      card.append(
        App.element("h3", guide.title),
        App.element("p", guide.summary),
        App.element("p", `${guide.difficulty} · about ${guide.minutes} minutes${needs.length ? ` · needs: ${needs.join(", ")}` : ""}`, "availability"),
      );
      list.append(card);
    }
  }

  /**
   * Render the reservation list and its confirm form's state.
   */
  renderBasket() {
    const list = document.querySelector("#basket-lines");
    const status = document.querySelector("#basket-status");
    const basket = this.basketState();
    list.replaceChildren();
    if (basket.lines.length === 0) {
      list.append(App.element("li", "Nothing reserved yet. Pick a tool and a day above."));
    } else {
      for (const line of basket.lines) {
        list.append(App.element("li", `${line.tool} - collect ${line.dayLabel}`));
      }
    }
    status.textContent = `${basket.lines.length} of ${basket.max} tools on your reservation list.`;
  }

  /**
   * Render this tab's own bookings.
   */
  renderBookings() {
    const list = document.querySelector("#bookings-list");
    list.replaceChildren();
    if (this.bookings.length === 0) {
      list.append(App.element("li", "No bookings on this page yet."));
    } else {
      for (const booking of this.bookings) {
        list.append(App.element("li", `${booking.code} (${booking.kind}): ${booking.summary} - ${booking.status}`));
      }
    }
  }

  /**
   * Fill the page's selects and panels and connect the forms.
   */
  start() {
    this.reserveForm = document.querySelector("#reserve-form");
    this.confirmForm = document.querySelector("#basket-confirm-form");
    this.slotForm = document.querySelector("#slot-form");
    this.cancelForm = document.querySelector("#cancel-form");
    this.reserveForm.addEventListener("submit", this.onReserve.bind(this));
    this.confirmForm.addEventListener("submit", this.onConfirm.bind(this));
    this.slotForm.addEventListener("submit", this.onBookSlot.bind(this));
    this.cancelForm.addEventListener("submit", this.onCancel.bind(this));
    for (const form of [this.reserveForm, this.confirmForm, this.slotForm, this.cancelForm]) {
      form.addEventListener("input", this.clearMessage.bind(this));
    }
    this.render();
  }

  /**
   * Show a refusal on the form field it belongs to, or on a panel's status line.
   *
   * :param form: The form the visitor used.
   * :param refusal: The operation's refusal, with field and reason.
   * :param fieldMap: Field name to element id on that form.
   * :param statusId: The status line for refusals no field owns.
   */
  showRefusal(form, refusal, fieldMap, statusId) {
    const id = fieldMap[refusal.field];
    const field = id ? document.querySelector(`#${id}`) : null;
    if (field !== null) {
      field.setCustomValidity(refusal.reason);
      form.reportValidity();
    } else {
      document.querySelector(`#${statusId}`).textContent = refusal.reason;
    }
  }

  /**
   * Add the selected tool and day to the reservation list.
   *
   * :param event: The submit event.
   */
  onReserve(event) {
    event.preventDefault();
    document.querySelector("#basket-status").textContent = "";
    const toolId = document.querySelector("#tool-select").value;
    const day = document.querySelector("#day-select").value;
    const lines = this.basket.filter((line) => line.toolId !== toolId);
    lines.push({ toolId: toolId, day: day });
    const result = this.setReservations(lines);
    if (!result.ok) {
      this.showRefusal(this.reserveForm, result, { toolId: "tool-select", day: "day-select", lines: null }, "basket-status");
    }
  }

  /**
   * Confirm the reservation list with the visitor's name.
   *
   * :param event: The submit event.
   */
  onConfirm(event) {
    event.preventDefault();
    document.querySelector("#basket-status").textContent = "";
    const result = this.confirmReservations({
      visitorName: document.querySelector("#reserver-name").value,
      expectedVersion: this.version,
    });
    if (!result.ok) {
      this.showRefusal(this.confirmForm, result, { visitorName: "reserver-name" }, "basket-status");
      return;
    }
    this.confirmForm.reset();
    document.querySelector("#basket-status").textContent = `Reserved: ${result.code}. ${result.collect}`;
  }

  /**
   * Book a repair café slot from the page's own form.
   *
   * :param event: The submit event.
   */
  onBookSlot(event) {
    event.preventDefault();
    document.querySelector("#slot-status").textContent = "";
    const result = this.bookRepairSlot({
      sessionId: document.querySelector("#session-select").value,
      itemDescription: document.querySelector("#item-desc").value,
      visitorName: document.querySelector("#fixer-name").value,
      expectedVersion: this.version,
    });
    if (!result.ok) {
      this.showRefusal(this.slotForm, result, { sessionId: "session-select", itemDescription: "item-desc", visitorName: "fixer-name" }, "slot-status");
      return;
    }
    this.slotForm.reset();
    document.querySelector("#slot-status").textContent = `Booked: ${result.code}. ${result.bring}`;
  }

  /**
   * Cancel one of this tab's own bookings.
   *
   * :param event: The submit event.
   */
  onCancel(event) {
    event.preventDefault();
    document.querySelector("#cancel-status").textContent = "";
    const result = this.cancelBooking({
      code: document.querySelector("#cancel-code").value,
      visitorName: document.querySelector("#cancel-name").value,
      expectedVersion: this.version,
    });
    if (!result.ok) {
      this.showRefusal(this.cancelForm, result, { code: "cancel-code", visitorName: "cancel-name" }, "cancel-status");
      return;
    }
    this.cancelForm.reset();
    document.querySelector("#cancel-status").textContent = result.summary;
  }

  /**
   * Clear a field's message as soon as the visitor edits it.
   *
   * :param event: The input event.
   */
  clearMessage(event) {
    event.target.setCustomValidity("");
  }
}

// Start only on the site's page. The action bridge (bridge/bridge-actions.js) imports this
// file for the catalog and its helpers, in a frame that has none of the page's elements.
if (typeof document !== "undefined" && document.querySelector("#tools-list") !== null) {
  App.page = new App();
  App.page.start();
}
