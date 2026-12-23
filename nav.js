// Shared top bar: edit it here and every page that loads nav.js updates.
document.body.insertAdjacentHTML("afterbegin", `
  <nav id="topbar">
    <a href="index.html" title="Back to index"><img height=64 src="images/icons8-lua-language-96.png"></a>
    <input id="search" type="search" placeholder="Search commands...">
  </nav>`);