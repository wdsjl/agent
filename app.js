const timeZones = [
  { city: "檀香山", region: "美国", zone: "Pacific/Honolulu", keywords: "honolulu hawaii utc-10" },
  { city: "洛杉矶", region: "美国", zone: "America/Los_Angeles", keywords: "los angeles la pacific utc-8 utc-7" },
  { city: "丹佛", region: "美国", zone: "America/Denver", keywords: "denver mountain utc-7 utc-6" },
  { city: "芝加哥", region: "美国", zone: "America/Chicago", keywords: "chicago central utc-6 utc-5" },
  { city: "纽约", region: "美国", zone: "America/New_York", keywords: "new york eastern utc-5 utc-4" },
  { city: "圣保罗", region: "巴西", zone: "America/Sao_Paulo", keywords: "sao paulo brazil utc-3" },
  { city: "伦敦", region: "英国", zone: "Europe/London", keywords: "london gmt utc+0 utc+1" },
  { city: "巴黎", region: "法国", zone: "Europe/Paris", keywords: "paris berlin cet utc+1 utc+2" },
  { city: "开罗", region: "埃及", zone: "Africa/Cairo", keywords: "cairo egypt utc+2 utc+3" },
  { city: "约翰内斯堡", region: "南非", zone: "Africa/Johannesburg", keywords: "johannesburg south africa utc+2" },
  { city: "迪拜", region: "阿联酋", zone: "Asia/Dubai", keywords: "dubai uae utc+4" },
  { city: "新德里", region: "印度", zone: "Asia/Kolkata", keywords: "new delhi kolkata india utc+5:30" },
  { city: "曼谷", region: "泰国", zone: "Asia/Bangkok", keywords: "bangkok thailand utc+7" },
  { city: "北京", region: "中国", zone: "Asia/Shanghai", keywords: "beijing shanghai china utc+8" },
  { city: "新加坡", region: "新加坡", zone: "Asia/Singapore", keywords: "singapore utc+8" },
  { city: "东京", region: "日本", zone: "Asia/Tokyo", keywords: "tokyo japan utc+9" },
  { city: "首尔", region: "韩国", zone: "Asia/Seoul", keywords: "seoul korea utc+9" },
  { city: "悉尼", region: "澳大利亚", zone: "Australia/Sydney", keywords: "sydney australia utc+10 utc+11" },
  { city: "奥克兰", region: "新西兰", zone: "Pacific/Auckland", keywords: "auckland new zealand utc+12 utc+13" },
  { city: "协调世界时", region: "UTC", zone: "UTC", keywords: "utc gmt zulu" },
];

const grid = document.querySelector("#timezone-grid");
const searchInput = document.querySelector("#zone-search");
const emptyState = document.querySelector("#empty-state");
const localTime = document.querySelector("#local-time");
const localZone = document.querySelector("#local-zone");
const lastUpdated = document.querySelector("#last-updated");

const timeFormatter = new Intl.DateTimeFormat("zh-CN", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

const localZoneName = Intl.DateTimeFormat().resolvedOptions().timeZone || "本地时区";
localZone.textContent = localZoneName;

function getParts(date, timeZone) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hour: "numeric",
    hour12: false,
  }).formatToParts(date);

  return {
    hour: Number(parts.find((part) => part.type === "hour")?.value ?? 0),
  };
}

function formatTime(date, timeZone) {
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(date);
}

function formatDate(date, timeZone) {
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}

function formatOffset(date, timeZone) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone,
    timeZoneName: "shortOffset",
  });
  const offset = formatter
    .formatToParts(date)
    .find((part) => part.type === "timeZoneName")?.value;

  if (!offset || offset === "GMT") {
    return "UTC+0";
  }

  return offset.replace("GMT", "UTC");
}

function isNight(hour) {
  return hour < 6 || hour >= 18;
}

function createCard(zoneInfo) {
  const card = document.createElement("article");
  card.className = "timezone-card";
  card.dataset.search = [
    zoneInfo.city,
    zoneInfo.region,
    zoneInfo.zone,
    zoneInfo.keywords,
  ]
    .join(" ")
    .toLowerCase();
  card.innerHTML = `
    <div class="timezone-card__top">
      <div>
        <h3 class="timezone-card__city"></h3>
        <p class="timezone-card__meta"></p>
      </div>
      <span class="timezone-card__badge"></span>
    </div>
    <p class="timezone-card__time"></p>
    <p class="timezone-card__date"></p>
  `;

  card.querySelector(".timezone-card__city").textContent = zoneInfo.city;
  card.querySelector(".timezone-card__meta").textContent = `${zoneInfo.region} · ${zoneInfo.zone}`;
  return card;
}

const cards = timeZones.map((zoneInfo) => {
  const card = createCard(zoneInfo);
  grid.append(card);
  return { ...zoneInfo, element: card };
});

function renderTimes() {
  const now = new Date();
  localTime.textContent = timeFormatter.format(now);
  lastUpdated.textContent = `已更新：${timeFormatter.format(now)}`;

  cards.forEach((cardInfo) => {
    const { hour } = getParts(now, cardInfo.zone);
    cardInfo.element.classList.toggle("is-night", isNight(hour));
    cardInfo.element.querySelector(".timezone-card__badge").textContent = formatOffset(
      now,
      cardInfo.zone,
    );
    cardInfo.element.querySelector(".timezone-card__time").textContent = formatTime(
      now,
      cardInfo.zone,
    );
    cardInfo.element.querySelector(".timezone-card__date").textContent = formatDate(
      now,
      cardInfo.zone,
    );
  });
}

function filterCards() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  cards.forEach((cardInfo) => {
    const isVisible = cardInfo.element.dataset.search.includes(query);
    cardInfo.element.hidden = !isVisible;
    visibleCount += isVisible ? 1 : 0;
  });

  emptyState.hidden = visibleCount > 0;
}

searchInput.addEventListener("input", filterCards);
renderTimes();
setInterval(renderTimes, 1000);
