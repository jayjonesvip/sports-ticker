<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>Sports Ticker Admin</title>
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <link rel="stylesheet" href="assets/css/styles.css" />
</head>

<body class="admin-page">
  <main class="admin-shell">
    <header class="admin-header">
      <div>
        <h1>Sports Ticker Admin</h1>
        <p>Choose the ticker options. These save to this browser using localStorage.</p>
      </div>

      <a class="button ghost" href="index.html">Open Ticker</a>
    </header>

    <form id="settingsForm" class="settings-grid">
      <section class="admin-card">
        <h2>Display</h2>

        <label>
          Dashboard title
          <input id="dashboardTitle" name="dashboardTitle" type="text" />
        </label>

        <label>
          Ticker label
          <input id="tickerLabel" name="tickerLabel" type="text" />
        </label>

        <label>
          Sport icon / emoji
          <input id="sportIcon" name="sportIcon" type="text" maxlength="4" />
        </label>

        <label>
          Alert title
          <input id="alertTitle" name="alertTitle" type="text" />
        </label>

        <label>
          Accent color
          <input id="accentColor" name="accentColor" type="color" />
        </label>
      </section>

      <section class="admin-card">
        <h2>Sports API</h2>

        <label>
          API key
          <input id="apiKey" name="apiKey" type="text" autocomplete="off" />
        </label>

        <label>
          League preset
          <select id="leaguePreset" name="leaguePreset">
            <option value="">Custom / manual</option>
            <option value="nfl">NFL - 4391</option>
          </select>
        </label>

        <label>
          League ID
          <input id="leagueId" name="leagueId" type="text" />
        </label>

        <label>
          League name
          <input id="leagueName" name="leagueName" type="text" />
        </label>

        <label>
          Watched team
          <input id="watchedTeam" name="watchedTeam" type="text" />
        </label>
      </section>

      <section class="admin-card">
        <h2>Behavior</h2>

        <label>
          Refresh seconds
          <input id="refreshSeconds" name="refreshSeconds" type="number" min="30" max="900" step="5" />
        </label>

        <label>
          Ticker speed seconds
          <input id="tickerSpeedSeconds" name="tickerSpeedSeconds" type="number" min="15" max="180" step="1" />
        </label>

        <label>
          Alert duration seconds
          <input id="alertDurationSeconds" name="alertDurationSeconds" type="number" min="2" max="30" step="1" />
        </label>

        <label class="check-row">
          <input id="showSidePanel" name="showSidePanel" type="checkbox" />
          Show right-side games panel
        </label>

        <label class="check-row">
          <input id="enableScoreAlert" name="enableScoreAlert" type="checkbox" />
          Show alert when watched team score increases
        </label>

        <label class="check-row">
          <input id="demoMode" name="demoMode" type="checkbox" />
          Demo mode / fake games
        </label>
      </section>

      <section class="admin-card wide">
        <h2>Actions</h2>

        <div class="button-row">
          <button class="button primary" type="submit">Save Settings</button>
          <button class="button" id="resetButton" type="button">Reset Defaults</button>
          <button class="button" id="testAlertButton" type="button">Test Alert</button>
        </div>

        <p id="status" class="status"></p>

        <div class="hint">
          Tip: keep refresh at 60 seconds or slower for the free API. Open the ticker in another tab/window, then use Test Alert here.
        </div>
      </section>
    </form>
  </main>

  <script src="assets/js/config.js"></script>
  <script src="assets/js/admin.js"></script>
</body>
</html>
