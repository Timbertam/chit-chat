// Fills every <tbody data-tag="..."> with the matching entries from commands.js.
// data-tag="*" shows every entry. Optional per page: data-sfx="SFX/other_sound.ogg"
const DEFAULT_SFX = "SFX/sfx_dssele.ogg";
const COPIED_TEXT = "COPIED! ;D";

function previewButton(label, img, text, sfx) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.onmouseover = () => showImage(button, img);
  button.onmouseout = () => hideImage(button);

  let timer;
  button.onclick = () => {
    navigator.clipboard.writeText(text);   // always the real command, never the button's label
    new Audio(sfx).play();
    button.textContent = COPIED_TEXT;
    clearTimeout(timer);                   // spam clicks restart the 1 second countdown
    timer = setTimeout(() => (button.textContent = label), 1000);
  };
  return button;
}

document.querySelectorAll("tbody[data-tag]").forEach(body => {
  const sfx = body.dataset.sfx || DEFAULT_SFX;
  const tag = body.dataset.tag;

  COMMANDS
  .filter(c => tag === "*" || (c.tags || []).includes(tag))
  .forEach(c => {
    let row;
    try {
      row = body.insertRow();
      const names = String(c.cmd).split(" ");   // "valley mobius" = two names for the same scene
      row.dataset.cmd = c.cmd;                  // lets search.js find this entry again

      const nameCell = row.insertCell();
      names.forEach((name, i) => {
        if (i) nameCell.append(document.createElement("br"));
        nameCell.append(name);
      });

      // [D] copies the first name; each variant copies name + label (rain + night = rainnight)
      const buttons = row.insertCell();
      if (c.img) buttons.append(previewButton("[D]", c.img, names[0], sfx), " ");
      for (const [label, img] of Object.entries(c.variants || {})) {
        buttons.append(previewButton(label, img, names[0] + label, sfx), " ");
      }

    } catch (err) {
      // one bad entry must never stop the ones after it
      if (row) row.remove();
      console.error("Skipped a broken entry in commands.js:", c, err);
    }
  });
});
