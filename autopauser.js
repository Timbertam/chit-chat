// Shared audio helper for every page. Load it AFTER nav.js, before </body>.
//  - starting one song pauses the others (always on)
//  - leaving the window (alt-tab, other tab) pauses the music, if the switch is on
//  - the switch lives at the right end of the navbar and remembers its position between visits
(() => {
  const KEY = "pauseOnLeave";

  // Saved in the browser; defaults to ON. try/catch because storage can be blocked.
  const load = () => { try { return localStorage.getItem(KEY) !== "off"; } catch { return true; } };
  const save = on => { try { localStorage.setItem(KEY, on ? "on" : "off"); } catch {} };

  let pauseOnLeave = load();

  const pauseAll = except =>
  document.querySelectorAll("audio").forEach(a => { if (a !== except) a.pause(); });

  document.addEventListener("play", e => pauseAll(e.target), true);
  window.addEventListener("blur", () => { if (pauseOnLeave) pauseAll(); });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && pauseOnLeave) pauseAll();
  });

    // The switch. Colors are the first line of the CSS.
    document.head.insertAdjacentHTML("beforeend", `<style>
    #focus-toggle {
    --on: #c0f; --off: #555; --text: #0ff;
    display: flex; align-items: center; gap: 8px;
    margin-left: auto;             /* pushes it to the right end of the bar */
    color: var(--text);
    font: inherit; line-height: 1; white-space: nowrap;
    cursor: pointer; user-select: none;
    }
    #focus-toggle input { position: absolute; opacity: 0; pointer-events: none; }
    #focus-toggle .track {
    position: relative; width: 36px; height: 20px; border-radius: 10px;
    background: var(--off); transition: background 0.2s;
    }
    #focus-toggle .track::after {
    content: ""; position: absolute; top: 2px; left: 2px;
    width: 16px; height: 16px; border-radius: 50%;
    background: #fff; transition: transform 0.2s;
    }
    #focus-toggle input:checked + .track { background: var(--on); }
    #focus-toggle input:checked + .track::after { transform: translateX(16px); }
    #focus-toggle input:focus-visible + .track { outline: 2px solid #fff; }
    @media (max-width: 600px) { #focus-toggle .label { display: none; } }  /* narrow screens: switch only */
    </style>`);

    const bar = document.getElementById("topbar");   // built by nav.js
    (bar || document.body).insertAdjacentHTML("beforeend", `
    <label id="focus-toggle" title="When on, the music pauses as soon as you switch to another window or tab">
    <input type="checkbox" ${pauseOnLeave ? "checked" : ""}>
    <span class="track"></span>
    <span class="label">SHUT UP</span>
    </label>`);

      const box = document.querySelector("#focus-toggle input");

  box.addEventListener("change", () => {
    pauseOnLeave = box.checked;
    save(pauseOnLeave);
  });

  // Follow the saved value when another tab flips the switch
  addEventListener("storage", e => {
    if (e.key !== KEY) return;
    pauseOnLeave = load();
    box.checked = pauseOnLeave;
  });

  // ...and when a page comes back from the Back/Forward cache
  addEventListener("pageshow", e => {
    if (!e.persisted) return;
    pauseOnLeave = load();
    box.checked = pauseOnLeave;
  });
})();
