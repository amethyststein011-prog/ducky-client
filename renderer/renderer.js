// Simple renderer script: view switching, settings and overlay toggle

const navButtons = document.querySelectorAll('.nav button');
const views = document.querySelectorAll('.view');
const floatingDuck = document.getElementById('floating-duck');

navButtons.forEach(btn => btn.addEventListener('click', () => {
  navButtons.forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  const view = btn.dataset.view;
  views.forEach(v=>v.classList.remove('active'));
  const el = document.getElementById(view);
  if (el) el.classList.add('active');
}));

// settings
const accentColor = document.getElementById('accentColor');
const blur = document.getElementById('blur');
const duckEnabled = document.getElementById('duckEnabled');

accentColor.addEventListener('input', (e)=>{
  document.documentElement.style.setProperty('--accent', e.target.value);
});

blur.addEventListener('input', (e)=>{
  document.getElementById('view').style.backdropFilter = `blur(${e.target.value}px)`;
});

duckEnabled.addEventListener('change', (e)=>{
  floatingDuck.style.display = e.target.checked ? 'block' : 'none';
});

// Overlay toggle from main process
if (window.electronAPI && window.electronAPI.onToggleOverlay) {
  window.electronAPI.onToggleOverlay(() => {
    // for now, toggle a simple border to indicate overlay
    document.body.classList.toggle('overlay-visible');
    alert('Overlay toggled (placeholder)');
  });
}
