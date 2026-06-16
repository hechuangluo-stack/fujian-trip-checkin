(function initTravelApp() {
  const storageKey = "fujian-trip-checkins-v1";
  let activeDayId = TRIP_DATA.days[0].id;
  let checkinStatus = loadStatus();

  const elements = {
    budgetTotal: document.getElementById("budgetTotal"),
    closeViewer: document.getElementById("closeViewer"),
    dayPanel: document.getElementById("dayPanel"),
    dayTabs: document.getElementById("dayTabs"),
    progressCount: document.getElementById("progressCount"),
    progressPercent: document.getElementById("progressPercent"),
    progressRing: document.getElementById("progressRing"),
    resetButton: document.getElementById("resetButton"),
    routeList: document.getElementById("routeList"),
    viewer: document.getElementById("imageViewer"),
    viewerImage: document.getElementById("viewerImage"),
  };

  renderRoute();
  renderTabs();
  renderDay();
  renderProgress();
  renderBudget();
  bindGlobalActions();

  function loadStatus() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "{}");
      return TravelState.normalizeStatus(TRIP_DATA, saved);
    } catch (error) {
      return TravelState.createInitialStatus(TRIP_DATA);
    }
  }

  function saveStatus() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(checkinStatus));
    } catch (error) {
      // Some private browsing or local file contexts can block storage.
    }
  }

  function renderRoute() {
    elements.routeList.innerHTML = TRIP_DATA.route
      .map(
        (stop) => `
          <span class="route-stop">
            <span class="route-dot" aria-hidden="true"></span>
            ${stop}
          </span>
        `,
      )
      .join("");
  }

  function renderTabs() {
    elements.dayTabs.innerHTML = TRIP_DATA.days
      .map(
        (day, index) => `
          <button
            class="day-tab ${day.id === activeDayId ? "is-active" : ""}"
            type="button"
            data-day-id="${day.id}"
            aria-pressed="${day.id === activeDayId}"
          >
            <strong>D${index + 1}</strong>
            <span>${day.shortTitle}</span>
          </button>
        `,
      )
      .join("");

    elements.dayTabs.querySelectorAll(".day-tab").forEach((button) => {
      button.addEventListener("click", () => {
        activeDayId = button.dataset.dayId;
        renderTabs();
        renderDay();
        window.scrollTo({ top: elements.dayTabs.offsetTop, behavior: "smooth" });
      });
    });
  }

  function renderDay() {
    const day = TRIP_DATA.days.find((item) => item.id === activeDayId);
    const dayBudget = day.budget || [];
    const foods = day.foods || [];

    elements.dayPanel.innerHTML = `
      <article>
        <div class="day-cover" id="imageSection">
          <img src="${day.image}" alt="${day.title}行程图" />
          <div class="day-cover-content">
            <span class="day-badge">${day.badge}</span>
            <h2>${day.date}<br />${day.title}</h2>
            <p>${day.summary}</p>
          </div>
        </div>

        <section class="content-block" id="routeSection">
          <div class="block-title">
            <h3>今日安排</h3>
            <span class="weather-pill">${day.weatherHint}</span>
          </div>
          <div class="timeline">
            ${day.schedule
              .map(
                (item) => `
                  <div class="timeline-item">
                    <time>${item.time}</time>
                    <p>${item.text}</p>
                  </div>
                `,
              )
              .join("")}
          </div>
        </section>

        <section class="content-block" id="checkinsSection">
          <div class="block-title">
            <h3>今日打卡</h3>
            <span class="weather-pill">${day.checkins.filter((item) => checkinStatus[item.id]).length} / ${day.checkins.length}</span>
          </div>
          <div class="checkin-grid">
            ${day.checkins
              .map(
                (item) => `
                  <button
                    class="checkin-card ${checkinStatus[item.id] ? "is-done" : ""}"
                    type="button"
                    data-checkin-id="${item.id}"
                    aria-pressed="${Boolean(checkinStatus[item.id])}"
                  >
                    <span class="checkin-top">
                      <span class="icon-chip">${iconText(item.icon)}</span>
                      <span class="done-mark">${checkinStatus[item.id] ? "已" : "点"}</span>
                    </span>
                    <strong>${item.title}</strong>
                    <p>${item.detail}</p>
                  </button>
                `,
              )
              .join("")}
          </div>
        </section>

        ${
          foods.length
            ? `
              <section class="content-block">
                <div class="block-title">
                  <h3>吃喝清单</h3>
                </div>
                <div class="chip-list">${foods.map((food) => `<span class="info-chip">${food}</span>`).join("")}</div>
              </section>
            `
            : ""
        }

        ${
          dayBudget.length
            ? `
              <section class="content-block" id="budgetSection">
                <div class="block-title">
                  <h3>今日预算</h3>
                </div>
                <div class="chip-list">
                  ${dayBudget.map((item) => `<span class="info-chip">${item.label} ¥${item.amount}</span>`).join("")}
                </div>
              </section>
            `
            : ""
        }

        <section class="content-block">
          <div class="block-title">
            <h3>关键提醒</h3>
          </div>
          <ul class="note-list">
            ${day.notes.map((note) => `<li>${note}</li>`).join("")}
          </ul>
        </section>

        <section class="content-block">
          <div class="block-title">
            <h3>原始行程图</h3>
          </div>
          <button class="source-image" type="button" data-image="${day.image}">
            <img src="${day.image}" alt="${day.title}原始行程图预览" loading="lazy" />
            <span>点这里放大查看</span>
          </button>
        </section>
      </article>
    `;

    elements.dayPanel.querySelectorAll("[data-checkin-id]").forEach((button) => {
      button.addEventListener("click", () => {
        checkinStatus = TravelState.toggleCheckin(checkinStatus, button.dataset.checkinId);
        saveStatus();
        renderDay();
        renderProgress();
      });
    });

    elements.dayPanel.querySelectorAll("[data-image]").forEach((button) => {
      button.addEventListener("click", () => openViewer(button.dataset.image, day.title));
    });
  }

  function renderProgress() {
    const progress = TravelState.progressSummary(TRIP_DATA, checkinStatus);
    elements.progressCount.textContent = `${progress.done} / ${progress.total}`;
    elements.progressPercent.textContent = `${progress.percent}%`;
    elements.progressRing.style.background = `conic-gradient(#ffffff ${progress.percent * 3.6}deg, rgba(255, 255, 255, 0.22) 0deg)`;
  }

  function renderBudget() {
    elements.budgetTotal.textContent = `¥${TravelState.totalFixedBudget(TRIP_DATA)}`;
  }

  function bindGlobalActions() {
    elements.resetButton.addEventListener("click", () => {
      if (!window.confirm("要清空所有打卡状态吗？")) {
        return;
      }
      checkinStatus = TravelState.createInitialStatus(TRIP_DATA);
      saveStatus();
      renderDay();
      renderProgress();
    });

    elements.closeViewer.addEventListener("click", closeViewer);
    elements.viewer.addEventListener("click", (event) => {
      if (event.target === elements.viewer) {
        closeViewer();
      }
    });

    document.querySelectorAll(".bottom-nav [data-jump]").forEach((button) => {
      button.addEventListener("click", () => jumpTo(button.dataset.jump));
    });
  }

  function openViewer(image, title) {
    elements.viewerImage.src = image;
    elements.viewerImage.alt = `${title}原始行程图`;
    elements.viewer.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeViewer() {
    elements.viewer.hidden = true;
    elements.viewerImage.removeAttribute("src");
    document.body.style.overflow = "";
  }

  function jumpTo(target) {
    const targetMap = {
      budget: document.querySelector(".budget-panel"),
      checkins: document.getElementById("checkinsSection"),
      image: document.getElementById("imageSection"),
      route: document.querySelector(".route-strip"),
    };
    const node = targetMap[target];
    if (node) {
      node.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function iconText(icon) {
    const labels = {
      bed: "宿",
      book: "书",
      camera: "拍",
      car: "车",
      clock: "钟",
      hotel: "住",
      mosque: "清",
      mountain: "洞",
      noodle: "餐",
      palace: "宫",
      palette: "艺",
      rainbow: "彩",
      ship: "船",
      skewer: "吃",
      street: "街",
      sunset: "落",
      temple: "庙",
      theater: "演",
      ticket: "票",
      utensils: "食",
      walk: "逛",
      wave: "海",
    };
    return labels[icon] || "打";
  }
})();
