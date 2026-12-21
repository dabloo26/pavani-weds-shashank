import { venueById, wedding } from "./data.js";

const bind = {
  blessing: wedding.blessing,
  invitationLine: wedding.invitationLine,
  brideName: wedding.couple.bride.name,
  groomName: wedding.couple.groom.name,
  brideLineage: wedding.couple.bride.lineage,
  groomLineage: wedding.couple.groom.lineage,
  place: wedding.dates.place,
  countdownLabel: wedding.countdownLabel,
};

document.querySelectorAll("[data-bind]").forEach((node) => {
  const value = bind[node.dataset.bind];
  if (!value) return;
  if (node.dataset.bind === "invitationLine") {
    node.replaceChildren(...value.split("\n").map((line) => el("span", null, line)));
    return;
  }
  node.textContent = value;
});

const intro = document.querySelector("[data-intro]");
if (intro) {
  intro.hidden = false;
  if (wedding.coupleIntro) {
    intro.textContent = wedding.coupleIntro;
  } else {
    intro.append(el("span", "placeholder-label", "Placeholder"));
    intro.append(" A short introduction has not been written yet.");
  }
}

const journey = document.querySelector("#journey");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function mapLink(href, label) {
  const link = el("a", "chip", "Map");
  link.href = href;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "Map for " + label);
  return link;
}

function clock(time) {
  const match = String(time).match(/^(\d{1,2}:\d{2})\s*(AM|PM)\s*(.*)$/i);
  const node = document.createElement("time");
  if (!match) {
    node.textContent = time;
    return { node, rest: "" };
  }
  node.append(match[1], el("small", null, match[2].toUpperCase()));
  return { node, rest: match[3] };
}

function dateBits(iso) {
  const date = new Date(iso + "T12:00:00");
  return {
    month: date.toLocaleString("en-GB", { month: "long" }),
    numeral: String(date.getDate()),
    year: String(date.getFullYear()),
  };
}

function dateBar(sideLeft, iso, sideRight) {
  const bits = dateBits(iso);
  const bar = el("div", "datebar");
  bar.append(el("span", "side caps", sideLeft));
  const mid = el("span", "mid");
  mid.append(el("span", "caps", bits.month), el("b", null, bits.numeral), el("span", "caps", bits.year));
  bar.append(mid, el("span", "side caps", sideRight));
  return bar;
}

function fromLabel(time) {
  const match = String(time).match(/^(\d{1,2}):\d{2}\s*(AM|PM)/i);
  if (!match) return "";
  return "From " + Number(match[1]) + " " + match[2].toUpperCase();
}

function eventItem(event) {
  const venue = venueById(event.venueId);
  const item = el("li", "ev" + (event.kicker ? " wedding" : ""));
  const timed = clock(event.time);
  if (event.date) timed.node.dateTime = event.date;
  item.append(timed.node);
  const body = el("div", "body");
  const home = event.kicker ? el("div", "plaque") : body;
  if (event.kicker) home.append(el("span", "caps", event.kicker));
  home.append(el("h3", null, event.name));
  if (event.about && /^dress code/i.test(event.about)) home.append(el("p", "aside", event.about));
  if (venue) {
    home.append(el("p", null, venue.name));
    const chips = el("div", "chips");
    chips.append(mapLink(venue.map, event.name + " at " + venue.name));
    home.append(chips);
  }
  if (event.kicker) body.append(home);
  item.append(body);
  return item;
}

let featherCount = 0;

function feather() {
  const id = "pf" + featherCount++;
  const mark = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  mark.setAttribute("class", "feather");
  mark.setAttribute("viewBox", "0 0 360 56");
  mark.setAttribute("aria-hidden", "true");
  mark.innerHTML = `
    <defs>
      <linearGradient id="${id}-vane" gradientUnits="userSpaceOnUse" x1="-108" y1="0" x2="108" y2="0">
        <stop offset="0" stop-color="#e4bc6a"/>
        <stop offset="0.5" stop-color="#7a1c32"/>
        <stop offset="1" stop-color="#e4bc6a"/>
      </linearGradient>
    </defs>
    <line x1="8" y1="28" x2="108" y2="28" stroke="#7a1c32" stroke-width="1" stroke-linecap="round"/>
    <line x1="252" y1="28" x2="352" y2="28" stroke="#7a1c32" stroke-width="1" stroke-linecap="round"/>
    <g transform="translate(180 28)">
      <path d="M0 0 C-30 -16 -78 -14 -108 0 C-78 14 -30 16 0 0Z" fill="url(#${id}-vane)"/>
      <path d="M0 0 C30 -16 78 -14 108 0 C78 14 30 16 0 0Z" fill="url(#${id}-vane)"/>
      <g fill="none" stroke="#fff8ee" stroke-width="0.8" stroke-linecap="round" opacity="0.85">
        <path d="M-96 -6 C-78 -4 -62 -2 -48 0"/>
        <path d="M-96 6 C-78 4 -62 2 -48 0"/>
        <path d="M-78 -12 C-64 -8 -52 -4 -40 0"/>
        <path d="M-78 12 C-64 8 -52 4 -40 0"/>
        <path d="M-58 -14 C-48 -9 -40 -4 -30 0"/>
        <path d="M-58 14 C-48 9 -40 4 -30 0"/>
        <path d="M96 -6 C78 -4 62 -2 48 0"/>
        <path d="M96 6 C78 4 62 2 48 0"/>
        <path d="M78 -12 C64 -8 52 -4 40 0"/>
        <path d="M78 12 C64 8 52 4 40 0"/>
        <path d="M58 -14 C48 -9 40 -4 30 0"/>
        <path d="M58 14 C48 9 40 4 30 0"/>
      </g>
      <line x1="-108" y1="0" x2="108" y2="0" stroke="#7a1c32" stroke-width="1"/>
      <ellipse rx="16" ry="19" fill="#7a1c32"/>
      <ellipse rx="13" ry="15.5" fill="#e4bc6a"/>
      <ellipse rx="9.4" ry="11.4" fill="#7a1c32"/>
      <ellipse rx="6.2" ry="7.6" fill="#fff8ee"/>
      <ellipse rx="3.1" ry="3.8" fill="#7a1c32"/>
      <ellipse cx="-1.1" cy="-1.4" rx="1" ry="1.2" fill="#e4bc6a"/>
    </g>
  `;
  return mark;
}

function programme() {
  const section = el("section", "programme");
  const head = el("div", "head");
  head.append(el("h2", null, "The Celebrations"));
  section.append(head);
  const days = [];
  wedding.events.forEach((event) => {
    let day = days.find((item) => item.date === event.date);
    if (!day) {
      day = { date: event.date, name: event.day, events: [] };
      days.push(day);
    }
    day.events.push(event);
  });
  days.forEach((day, index) => {
    if (index) section.append(feather());
    const block = el("div", "day");
    block.append(dateBar(day.name, day.date, fromLabel(day.events[0].time)));
    const list = el("ol", "events");
    day.events.forEach((event) => list.append(eventItem(event)));
    block.append(list);
    section.append(block);
  });
  return section;
}

function places() {
  const section = el("section", "places");
  const head = el("div", "head");
  head.append(el("h2", null, "Finding your way"), el("p", null, "Every place opens in Google Maps"));
  section.append(head);
  const card = el("div", "places-card");
  const list = el("ul");
  wedding.venues.forEach((venue) => {
    const item = el("li");
    item.append(el("span", "caps", venue.when));
    const title = el("div", "place-title");
    title.append(el("h3", null, venue.name), mapLink(venue.map, venue.name));
    item.append(title);
    if (venue.detail) item.append(el("p", null, venue.detail));
    list.append(item);
  });
  card.append(list);
  section.append(card);
  return section;
}

function rsvp() {
  const section = el("section", "rsvp");
  section.append(el("span", "caps", "RSVP"), el("h2", null, wedding.rsvp.name), el("p", null, wedding.rsvp.role));
  wedding.rsvp.phones.forEach((phone) => {
    const number = el("button", "num", phone.display);
    number.type = "button";
    number.dataset.copy = phone.display;
    number.setAttribute("aria-label", "Copy " + phone.display);
    section.append(number);
  });
  return section;
}

function closing() {
  const section = el("footer", "closing");
  section.append(el("p", "line", wedding.closing.line), el("p", null, wedding.closing.sub));
  const mark = el("div", "mark");
  mark.setAttribute("role", "img");
  mark.setAttribute("aria-label", "Pavani and Shashank, 23 and 24 January 2027");
  mark.innerHTML = `
    <svg viewBox="0 0 260 172" aria-hidden="true">
      <ellipse cx="130" cy="94" rx="116" ry="66" fill="var(--paper-hi)"/>
      <ellipse cx="130" cy="94" rx="124" ry="74" fill="none" stroke="currentColor" stroke-width="0.7"/>
      <ellipse cx="130" cy="94" rx="116" ry="66" fill="none" stroke="currentColor" stroke-width="1.2"/>
      <ellipse cx="130" cy="28" rx="30" ry="16" fill="var(--paper)"/>
      <g transform="translate(130 30)" fill="currentColor">
        <path d="M0 5 C-10 3 -24 -4 -38 0 C-24 3 -12 7 0 5Z"/>
        <path d="M0 5 C10 3 24 -4 38 0 C24 3 12 7 0 5Z"/>
        <path d="M-14 3 C-20 -6 -8 -10 -4 -3" fill="none" stroke="currentColor" stroke-width="0.9"/>
        <path d="M14 3 C20 -6 8 -10 4 -3" fill="none" stroke="currentColor" stroke-width="0.9"/>
        <ellipse cy="-2" rx="4.4" ry="3.5" fill="var(--paper-hi)"/>
        <ellipse cy="-2" rx="1.7" ry="1.35" fill="currentColor"/>
      </g>
    </svg>
    <div class="mark-face">
      <div class="mark-letters"><span>P</span><em>&amp;</em><span>S</span></div>
      <div class="mark-line" aria-hidden="true"><i></i></div>
      <p class="mark-date">23 · 24 · 2027</p>
    </div>`;
  section.append(mark);
  return section;
}

if (journey) {
  journey.append(programme(), feather(), places(), feather(), rsvp(), feather(), closing());
}

const pad = (value) => String(value).padStart(2, "0");
const countdown = document.querySelector("[data-countdown]");
if (countdown) {
  const target = new Date(wedding.countdownTarget).getTime();
  const units = {
    days: countdown.querySelector('[data-unit="days"]'),
    hours: countdown.querySelector('[data-unit="hours"]'),
    mins: countdown.querySelector('[data-unit="mins"]'),
    secs: countdown.querySelector('[data-unit="secs"]'),
  };
  const tick = () => {
    const remaining = Math.max(0, target - Date.now());
    const total = Math.floor(remaining / 1000);
    units.days.textContent = pad(Math.floor(total / 86400));
    units.hours.textContent = pad(Math.floor((total % 86400) / 3600));
    units.mins.textContent = pad(Math.floor((total % 3600) / 60));
    units.secs.textContent = pad(total % 60);
    return remaining;
  };
  if (!Number.isNaN(target)) {
    tick();
    const timer = window.setInterval(() => {
      if (tick() === 0) window.clearInterval(timer);
    }, 1000);
  }
}

let copyTimer = 0;
document.querySelectorAll("[data-copy]").forEach((button) => {
  button.addEventListener("click", async () => {
    const pretty = button.dataset.copy;
    try {
      await navigator.clipboard.writeText(pretty);
    } catch (error) {
      return;
    }
    button.dataset.copied = "true";
    window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      button.dataset.copied = "false";
    }, 1600);
  });
});
