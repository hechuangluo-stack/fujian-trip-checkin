(function attachTravelState(root) {
  function getCheckins(data) {
    return data.days.flatMap((day) =>
      day.checkins.map((checkin) => ({
        ...checkin,
        dayId: day.id,
        dayTitle: day.shortTitle,
        date: day.date,
      })),
    );
  }

  function totalFixedBudget(data) {
    return data.budget.reduce((sum, item) => sum + item.amount, 0);
  }

  function createInitialStatus(data) {
    return getCheckins(data).reduce((status, checkin) => {
      status[checkin.id] = false;
      return status;
    }, {});
  }

  function normalizeStatus(data, savedStatus) {
    const validIds = new Set(getCheckins(data).map((checkin) => checkin.id));
    return Object.entries(savedStatus || {}).reduce((status, [id, value]) => {
      if (validIds.has(id)) {
        status[id] = Boolean(value);
      }
      return status;
    }, {});
  }

  function toggleCheckin(status, id) {
    return {
      ...status,
      [id]: !status[id],
    };
  }

  function progressSummary(data, status) {
    const total = getCheckins(data).length;
    const done = getCheckins(data).filter((checkin) => Boolean(status[checkin.id])).length;
    return {
      done,
      total,
      percent: total === 0 ? 0 : Math.round((done / total) * 100),
    };
  }

  const api = {
    createInitialStatus,
    getCheckins,
    normalizeStatus,
    progressSummary,
    toggleCheckin,
    totalFixedBudget,
  };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    root.TravelState = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : window);
