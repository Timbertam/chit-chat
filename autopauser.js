const pauseAll = except =>
document.querySelectorAll('audio').forEach(a => { if (a !== except) a.pause(); });
// another entry started playing
document.addEventListener('play', e => pauseAll(e.target), true);
// alt-tabbed into the game (or clicked another window)
window.addEventListener('blur', () => pauseAll());
// switched to another browser tab or minimized
document.addEventListener('visibilitychange', () => { if (document.hidden) pauseAll(); });
