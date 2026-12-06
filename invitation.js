const find = (selector) => document.querySelector(selector);
const localAsset = (image, asset) => {
  if (asset) image.setAttribute("src", asset);
};

const guest = [...(new URLSearchParams(location.search).get("guest") ?? "").replace(/\s+/gu, " ").trim()].slice(0, 100).join("");
if (guest) {
  const envelopeGuests = find("#envelope-guests");
  envelopeGuests.textContent = guest;
  envelopeGuests.hidden = false;
  find("#greeting").textContent = `${guest}!`;
}

const calendarDate = (iso) => new Date(`${iso.slice(0, 10)}T12:00:00Z`);
const dayFormat = new Intl.DateTimeFormat("ru-RU", { dateStyle: "long", timeZone: "UTC" });
const monthFormat = new Intl.DateTimeFormat("ru-RU", { month: "long", timeZone: "UTC" });
const day = calendarDate(wedding.startsAt);
find(".date-welcome").textContent = dayFormat.format(day);
const month = monthFormat.format(day);
find(".calendar-header").textContent = `${month[0].toLocaleUpperCase("ru")}${month.slice(1)}, ${day.getUTCFullYear()}`;

for (let offset = -2; offset <= 2; offset += 1) {
  const date = new Date(day);
  date.setUTCDate(day.getUTCDate() + offset);
  const cell = document.createElement("span");
  cell.textContent = date.getUTCDate();
  cell.title = dayFormat.format(date);
  if (offset === 0) {
    cell.className = "wedding-day";
    cell.setAttribute("aria-current", "date");
  }
  find(".calendar-days").append(cell);
}

for (const [screen, path] of Object.entries(wedding.hero)) {
  localAsset(find(`[data-hero="${screen}"]`), path);
}
const couplePhoto = find("#couple-photo");
localAsset(couplePhoto, wedding.couplePhoto);
find("#couple-photo-section").hidden = !wedding.couplePhoto;

for (const [kind, place] of Object.entries(wedding.places)) {
  find(`#${kind}-name`).textContent = place.name;
  find(`#${kind}-address`).textContent = place.address;
  const placeTime = find(`#${kind}-time`);
  placeTime.textContent = place.time;
  placeTime.hidden = !place.time;
  const photo = find(`#${kind}-photo`);
  localAsset(photo, place.photo);
  photo.alt = `Место проведения: ${place.name}`;
  find(`#${kind}-photo-wrap`).hidden = !place.photo;
  const route = find(`#${kind}-route`);
  route.href = place.mapUrl || `https://yandex.ru/maps/?text=${encodeURIComponent(place.address)}`;
  route.hidden = !place.address && !place.mapUrl;
}

const schedule = find(".timetable__block");
for (const [index, item] of wedding.schedule.entries()) {
  if (index > 0) {
    const heart = document.createElement("img");
    heart.src = "./heart-01.svg";
    heart.className = "soul-heart timetable__block-line-start";
    heart.alt = "";
    schedule.append(heart);
  }
  const entry = find("#schedule-item").content.cloneNode(true);
  entry.querySelector(".timetable__block-name").textContent = item.title;
  const time = entry.querySelector(".timetable__block-time");
  time.textContent = item.time;
  time.hidden = !item.time;
  entry.querySelector(".timetable__block-descr").textContent = item.description;
  schedule.append(entry);
}

const clock = find("#soul-clock");
const daySeconds = 86400;
const units = [
  [daySeconds, { one: "день", few: "дня", many: "дней" }],
  [3600, { one: "час", few: "часа", many: "часов" }],
  [60, { one: "минута", few: "минуты", many: "минут" }],
  [1, { one: "секунда", few: "секунды", many: "секунд" }],
];
const clockParts = units.map(() => {
  const part = find("#timer-item").content.firstElementChild.cloneNode(true);
  clock.append(part);
  return part;
});
const rules = new Intl.PluralRules("ru");
const eventTime = Date.parse(wedding.startsAt);

function renderClock() {
  let rest = Math.max(0, Math.floor((eventTime - Date.now()) / 1000));
  units.forEach(([duration, labels], index) => {
    const value = Math.floor(rest / duration);
    rest %= duration;
    clockParts[index].querySelector(".timer-value").textContent = String(value).padStart(2, "0");
    clockParts[index].querySelector(".timer__text").textContent = labels[rules.select(value)];
  });
}

renderClock();
if (eventTime > Date.now()) {
  const ticker = window.setInterval(() => {
    renderClock();
    if (Date.now() >= eventTime) window.clearInterval(ticker);
  }, 1000);
}

const intro = find("#intro-env-big");
const main = find("#invitation");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

function showSections() {
  if (reducedMotion || !("IntersectionObserver" in window)) return;
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("has-appeared");
      observer.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -44px 0px" });
  main.classList.add("with-reveal");
  document.querySelectorAll("[data-appear]").forEach((target) => observer.observe(target));
}

if (location.hash && document.getElementById(location.hash.slice(1))) {
  showSections();
} else {
  const seal = find("#env-seal");
  document.body.classList.add("sealed");
  main.inert = true;
  intro.hidden = false;
  seal.focus({ preventScroll: true });
  seal.addEventListener("click", () => {
    document.body.classList.remove("sealed");
    intro.classList.add("is-open");
    intro.inert = true;
    main.inert = false;
    find("#invitation-heading").focus({ preventScroll: true });
    showSections();
    if (reducedMotion) intro.hidden = true;
    else window.setTimeout(() => { intro.hidden = true; }, 2200);
  }, { once: true });
}
