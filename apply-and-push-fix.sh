window.SportsTickerConfig = (() => {
  const STORAGE_KEY = "sportsTicker.settings.v1";
  const TEST_ALERT_KEY = "sportsTicker.testAlert.v1";

  const DEFAULTS = {
    apiKey: "123",
    leagueId: "4391",
    leagueName: "NFL",
    watchedTeam: "Cleveland Browns",
    dashboardTitle: "Garage Sports Ticker",
    tickerLabel: "Ticker",
    sportIcon: "🏈",
    alertTitle: "Touchdown",
    accentColor: "#ff6a00",
    refreshSeconds: 60,
    tickerSpeedSeconds: 38,
    alertDurationSeconds: 8,
    showSidePanel: true,
    enableScoreAlert: true,
    demoMode: false
  };

  const LEAGUE_PRESETS = {
    nfl: {
      leagueId: "4391",
      leagueName: "NFL",
      sportIcon: "🏈",
      watchedTeam: "Cleveland Browns",
      alertTitle: "Touchdown"
    }
  };

  function coerceSettings(raw) {
    const merged = { ...DEFAULTS, ...(raw || {}) };

    merged.refreshSeconds = clampNumber(merged.refreshSeconds, 30, 900, DEFAULTS.refreshSeconds);
    merged.tickerSpeedSeconds = clampNumber(merged.tickerSpeedSeconds, 15, 180, DEFAULTS.tickerSpeedSeconds);
    merged.alertDurationSeconds = clampNumber(merged.alertDurationSeconds, 2, 30, DEFAULTS.alertDurationSeconds);

    merged.showSidePanel = Boolean(merged.showSidePanel);
    merged.enableScoreAlert = Boolean(merged.enableScoreAlert);
    merged.demoMode = Boolean(merged.demoMode);

    merged.apiKey = String(merged.apiKey || DEFAULTS.apiKey).trim();
    merged.leagueId = String(merged.leagueId || DEFAULTS.leagueId).trim();
    merged.leagueName = String(merged.leagueName || DEFAULTS.leagueName).trim();
    merged.watchedTeam = String(merged.watchedTeam || DEFAULTS.watchedTeam).trim();
    merged.dashboardTitle = String(merged.dashboardTitle || DEFAULTS.dashboardTitle).trim();
    merged.tickerLabel = String(merged.tickerLabel || DEFAULTS.tickerLabel).trim();
    merged.sportIcon = String(merged.sportIcon || DEFAULTS.sportIcon).trim();
    merged.alertTitle = String(merged.alertTitle || DEFAULTS.alertTitle).trim();
    merged.accentColor = isHexColor(merged.accentColor) ? merged.accentColor : DEFAULTS.accentColor;

    return merged;
  }

  function getSettings() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return coerceSettings(stored ? JSON.parse(stored) : DEFAULTS);
    } catch {
      return { ...DEFAULTS };
    }
  }

  function saveSettings(settings) {
    const clean = coerceSettings(settings);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
    return clean;
  }

  function resetSettings() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULTS));
    return { ...DEFAULTS };
  }

  function triggerTestAlert() {
    localStorage.setItem(TEST_ALERT_KEY, JSON.stringify({ at: Date.now() }));
  }

  function clampNumber(value, min, max, fallback) {
    const n = Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  }

  function isHexColor(value) {
    return /^#[0-9a-f]{6}$/i.test(String(value || ""));
  }

  return {
    STORAGE_KEY,
    TEST_ALERT_KEY,
    DEFAULTS,
    LEAGUE_PRESETS,
    getSettings,
    saveSettings,
    resetSettings,
    triggerTestAlert
  };
})();
