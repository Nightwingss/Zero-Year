const stories = [
  {
    source: "CNBC",
    category: "Markets",
    headline: "Wall Street watches the rate path as stocks test the limits of megacap leadership",
    summary: "Investors are weighing resilient corporate earnings against the risk that policy rates stay restrictive for longer than the equity rally has priced in.",
    date: "June 2, 2026",
    url: "https://www.cnbc.com/markets/",
    image: "assets/news/markets-rates.webp",
    priority: 1
  },
  {
    source: "MarketWatch",
    category: "Economy",
    headline: "Treasury yields remain the pressure point for risk assets as inflation data keeps traders cautious",
    summary: "Bond-market pricing is still shaping equity sentiment, with every inflation print feeding the debate over cuts, duration, and the durability of growth.",
    date: "June 2, 2026",
    url: "https://www.marketwatch.com/markets",
    image: "assets/news/treasury-yields.webp",
    priority: 2
  },
  {
    source: "Yahoo Finance",
    category: "Companies",
    headline: "AI capital spending stays at the center of the earnings story for chipmakers and cloud platforms",
    summary: "The market is still rewarding companies that can turn infrastructure demand into margin expansion while punishing vague payback timelines.",
    date: "June 2, 2026",
    url: "https://finance.yahoo.com/topic/ai/",
    image: "assets/news/ai-earnings.webp",
    priority: 3
  },
  {
    source: "CNBC",
    category: "Commodities",
    headline: "Oil traders focus on supply discipline and geopolitics as crude holds a risk premium",
    summary: "Energy markets are balancing demand uncertainty with production policy and persistent geopolitical risk across key shipping and supply routes.",
    date: "June 2, 2026",
    url: "https://www.cnbc.com/oil/",
    image: "assets/news/oil-supply.webp",
    priority: 4
  },
  {
    source: "MarketWatch",
    category: "Commodities",
    headline: "Gold keeps its haven bid as investors hedge against policy, currency, and election risk",
    summary: "Bullion remains supported by central-bank demand and portfolio hedging, even as real yields complicate the near-term setup.",
    date: "June 2, 2026",
    url: "https://www.marketwatch.com/investing/future/gold",
    image: "assets/news/gold-haven.webp",
    priority: 5
  },
  {
    source: "Yahoo Finance",
    category: "Markets",
    headline: "Global markets trade in a narrow band while investors wait for a clearer macro catalyst",
    summary: "Cross-asset moves suggest that traders are reluctant to extend risk positions before fresh signals from central banks, currencies, and earnings.",
    date: "June 2, 2026",
    url: "https://finance.yahoo.com/markets/",
    image: "assets/news/global-markets.webp",
    priority: 6
  },
  {
    source: "CNBC",
    category: "Economy",
    headline: "Consumers remain the swing factor as companies parse demand resilience and price fatigue",
    summary: "Retail and services data are becoming critical tests for the soft-landing narrative, especially where higher borrowing costs meet stretched household budgets.",
    date: "June 2, 2026",
    url: "https://www.cnbc.com/economy/",
    image: "assets/news/consumer-demand.webp",
    priority: 7
  },
  {
    source: "MarketWatch",
    category: "Companies",
    headline: "Earnings season puts margins, guidance, and buyback plans under sharper scrutiny",
    summary: "With valuations elevated in parts of the market, investors are demanding cleaner guidance and visible cost control from corporate management teams.",
    date: "June 2, 2026",
    url: "https://www.marketwatch.com/latest-news",
    image: "assets/news/corporate-earnings.webp",
    priority: 8
  },
  {
    source: "Yahoo Finance",
    category: "Markets",
    headline: "Dollar direction becomes a cross-market signal for stocks, commodities, and emerging assets",
    summary: "Currency moves are feeding into the inflation outlook, multinational earnings expectations, and the appetite for non-U.S. risk exposure.",
    date: "June 2, 2026",
    url: "https://finance.yahoo.com/topic/stock-market-news/",
    image: "assets/news/dollar-fx.webp",
    priority: 9
  }
];

const leadStory = document.querySelector("#leadStory");
const newsGrid = document.querySelector("#newsGrid");
const filterButtons = document.querySelectorAll(".filter-button");

function makeMeta(story) {
  return `
    <div class="story-meta">
      <span class="source-pill">${story.source}</span>
      <span>${story.category}</span>
      <span>${story.date}</span>
      <span>${estimateReadTime(story)} min read</span>
    </div>
  `;
}

function estimateReadTime(story) {
  const words = `${story.headline} ${story.summary}`.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 120));
}

function renderLead(story) {
  leadStory.innerHTML = `
    <div class="lead-copy">
      ${makeMeta(story)}
      <div>
        <h1>${story.headline}</h1>
        <p>${story.summary}</p>
      </div>
      <a class="read-link" href="${story.url}" target="_blank" rel="noreferrer">Read source</a>
    </div>
    <figure class="visual">
      <img src="${story.image}" alt="${story.category} related finance news image" />
    </figure>
  `;
}

function renderPage(activeSource = "All") {
  const sourceStories = stories
    .filter((story) => activeSource === "All" || story.source === activeSource)
    .sort((a, b) => a.priority - b.priority);
  const currentLead = sourceStories[0] || stories[0];

  renderLead(currentLead);
  renderGrid(activeSource, currentLead.priority);
}

function renderGrid(activeSource = "All", leadPriority = 1) {
  const filteredStories = stories
    .filter((story) => story.priority !== leadPriority)
    .filter((story) => activeSource === "All" || story.source === activeSource)
    .sort((a, b) => a.priority - b.priority);

  newsGrid.innerHTML = filteredStories.map((story) => `
    <article class="story-card" id="${story.category.toLowerCase()}">
      <figure class="story-visual visual">
        <img src="${story.image}" alt="${story.category} related finance news image" />
      </figure>
      <div class="story-body">
        <div>
          ${makeMeta(story)}
          <h3>${story.headline}</h3>
          <p>${story.summary}</p>
        </div>
        <a class="read-link" href="${story.url}" target="_blank" rel="noreferrer">Read source</a>
      </div>
    </article>
  `).join("");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    renderPage(button.dataset.filter);
  });
});

renderPage();
