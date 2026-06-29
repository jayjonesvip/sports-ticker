:root {
  --bg: #05070a;
  --panel: #111722;
  --panel2: #182131;
  --text: #f5f7fb;
  --muted: #9ca8ba;
  --accent: #ff6a00;
  --accent-text: #111;
  --good: #39ff88;
  --danger: #ff3b3b;
  --line: rgba(255, 255, 255, .12);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  color: var(--text);
  background:
    radial-gradient(circle at top left, color-mix(in srgb, var(--accent) 20%, transparent), transparent 30%),
    radial-gradient(circle at bottom right, rgba(0, 130, 255, .15), transparent 25%),
    var(--bg);
  font-family: Arial, Helvetica, sans-serif;
}

a {
  color: inherit;
}

.display-page {
  overflow: hidden;
}

.screen {
  height: 100vh;
  display: grid;
  grid-template-rows: auto 1fr auto;
}

.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  padding: 22px 32px;
  border-bottom: 1px solid var(--line);
  background: rgba(0, 0, 0, .35);
}

.brand {
  display: flex;
  align-items: center;
  gap: 16px;
  min-width: 0;
}

.logo {
  width: 54px;
  height: 54px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: linear-gradient(135deg, var(--accent), #9b2cff);
  font-size: 30px;
  font-weight: 900;
  box-shadow: 0 0 26px color-mix(in srgb, var(--accent) 38%, transparent);
  flex: 0 0 auto;
}

h1 {
  margin: 0;
  font-size: clamp(24px, 3vw, 46px);
  letter-spacing: 1px;
  text-transform: uppercase;
}

.sub {
  margin-top: 4px;
  color: var(--muted);
  font-size: 15px;
}

.top-actions {
  display: flex;
  align-items: center;
  gap: 22px;
}

.admin-link {
  color: var(--muted);
  text-decoration: none;
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 10px 14px;
  background: rgba(255, 255, 255, .06);
  font-weight: 800;
}

.clock {
  text-align: right;
  font-size: 18px;
  color: var(--muted);
}

.clock strong {
  display: block;
  color: var(--text);
  font-size: 34px;
}

.dashboard-layout {
  padding: 28px 32px 18px;
  display: grid;
  grid-template-columns: 1.3fr .7fr;
  gap: 26px;
  min-height: 0;
}

.dashboard-layout.no-side {
  grid-template-columns: 1fr;
}

.dashboard-layout.no-side .side {
  display: none;
}

.hero,
.side,
.admin-card {
  background: rgba(17, 23, 34, .86);
  border: 1px solid var(--line);
  border-radius: 26px;
  box-shadow: 0 18px 50px rgba(0, 0, 0, .35);
  overflow: hidden;
}

.hero {
  display: grid;
  grid-template-rows: auto 1fr;
}

.section-title {
  padding: 18px 22px;
  border-bottom: 1px solid var(--line);
  color: var(--muted);
  text-transform: uppercase;
  letter-spacing: 2px;
  font-size: 14px;
  background: rgba(0, 0, 0, .22);
}

.featured-game {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 24px;
  padding: 38px 36px;
}

.loading-card,
.error-card {
  grid-column: 1 / -1;
  border-radius: 18px;
  background: rgba(255, 255, 255, .06);
  color: var(--muted);
  padding: 26px;
  font-size: 22px;
}

.error-card {
  color: #ffd166;
}

.team {
  min-width: 0;
}

.team.away {
  text-align: right;
}

.team-name {
  font-size: clamp(28px, 4vw, 64px);
  font-weight: 900;
  line-height: 1;
  overflow-wrap: anywhere;
}

.team-label {
  margin-top: 12px;
  color: var(--muted);
  font-size: 18px;
  text-transform: uppercase;
  letter-spacing: 2px;
}

.score {
  font-size: clamp(52px, 8vw, 118px);
  font-weight: 900;
  line-height: .9;
  color: var(--good);
  text-shadow: 0 0 20px rgba(57, 255, 136, .28);
}

.versus {
  text-align: center;
  display: grid;
  gap: 10px;
  justify-items: center;
  color: var(--muted);
}

.vs {
  width: 76px;
  height: 76px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  border: 1px solid var(--line);
  background: rgba(0, 0, 0, .26);
  color: var(--text);
  font-size: 22px;
  font-weight: 900;
}

.status-pill {
  padding: 10px 16px;
  border-radius: 999px;
  background: rgba(255, 255, 255, .08);
  color: var(--muted);
  font-size: 14px;
  white-space: nowrap;
}

.game-meta {
  grid-column: 1 / -1;
  text-align: center;
  color: var(--muted);
  font-size: 22px;
  margin-top: 18px;
}

.side {
  min-height: 0;
  display: grid;
  grid-template-rows: auto 1fr;
}

.game-list {
  overflow: auto;
  padding: 14px;
}

.game-card {
  padding: 16px;
  border-radius: 18px;
  background: rgba(255, 255, 255, .06);
  border: 1px solid rgba(255, 255, 255, .08);
  margin-bottom: 12px;
}

.game-card .teams {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 20px;
  font-weight: 800;
}

.game-card .small-meta {
  margin-top: 9px;
  color: var(--muted);
  font-size: 14px;
}

.ticker-wrap {
  height: 74px;
  background: #000;
  border-top: 1px solid var(--line);
  display: flex;
  align-items: center;
  overflow: hidden;
}

.ticker-label {
  height: 100%;
  display: grid;
  place-items: center;
  padding: 0 28px;
  background: var(--accent);
  color: var(--accent-text);
  font-weight: 900;
  font-size: 22px;
  text-transform: uppercase;
  z-index: 2;
}

.ticker {
  white-space: nowrap;
  display: inline-block;
  padding-left: 100%;
  animation: scroll var(--ticker-speed, 38s) linear infinite;
  font-size: 24px;
  font-weight: 700;
}

.ticker span {
  margin-right: 52px;
}

@keyframes scroll {
  from { transform: translateX(0); }
  to { transform: translateX(-100%); }
}

.touchdown {
  position: fixed;
  inset: 0;
  display: none;
  place-items: center;
  background:
    radial-gradient(circle, color-mix(in srgb, var(--accent) 92%, white), rgba(0, 0, 0, .92) 62%),
    #000;
  z-index: 99;
  text-align: center;
  animation: pulse .8s alternate infinite;
}

.touchdown.show {
  display: grid;
}

.touchdown h2 {
  margin: 0;
  font-size: clamp(70px, 12vw, 190px);
  line-height: .85;
  text-transform: uppercase;
  letter-spacing: 5px;
  text-shadow: 0 12px 0 rgba(0, 0, 0, .35);
}

.touchdown p {
  margin-top: 24px;
  font-size: clamp(28px, 4vw, 58px);
  font-weight: 900;
}

@keyframes pulse {
  from { filter: brightness(1); }
  to { filter: brightness(1.25); }
}

/* Admin */
.admin-page {
  min-height: 100vh;
  overflow: auto;
}

.admin-shell {
  width: min(1120px, calc(100% - 32px));
  margin: 0 auto;
  padding: 32px 0 48px;
}

.admin-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 18px;
  margin-bottom: 22px;
}

.admin-header h1 {
  font-size: clamp(32px, 4vw, 56px);
}

.admin-header p {
  margin: 8px 0 0;
  color: var(--muted);
}

.settings-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
}

.admin-card {
  padding: 22px;
}

.admin-card.wide {
  grid-column: 1 / -1;
}

.admin-card h2 {
  margin: 0 0 18px;
  font-size: 22px;
}

label {
  display: grid;
  gap: 7px;
  margin-bottom: 16px;
  color: var(--muted);
  font-weight: 800;
}

input,
select {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 12px;
  padding: 12px 13px;
  background: rgba(0, 0, 0, .28);
  color: var(--text);
  font-size: 16px;
}

select option {
  background: #111722;
  color: #fff;
}

input[type="color"] {
  height: 46px;
  padding: 6px;
}

.check-row {
  display: flex;
  align-items: center;
  gap: 10px;
  color: var(--text);
}

.check-row input {
  width: auto;
  transform: scale(1.2);
}

.button-row {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.button {
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 12px 18px;
  background: rgba(255, 255, 255, .08);
  color: var(--text);
  cursor: pointer;
  text-decoration: none;
  font-weight: 900;
  font-size: 15px;
}

.button.primary {
  background: var(--accent);
  color: var(--accent-text);
}

.button.ghost {
  background: transparent;
}

.status {
  color: var(--good);
  min-height: 24px;
  font-weight: 900;
}

.hint {
  color: var(--muted);
  border-top: 1px solid var(--line);
  margin-top: 16px;
  padding-top: 16px;
}

@media (max-width: 900px) {
  .dashboard-layout,
  .settings-grid {
    grid-template-columns: 1fr;
  }

  .side {
    display: none;
  }

  .topbar,
  .admin-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .top-actions {
    width: 100%;
    justify-content: space-between;
  }
}
