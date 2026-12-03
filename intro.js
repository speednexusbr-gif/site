/* Entrada decorativa: não depende de load, da imagem ou do restante do app. */
(() => {
  const root = document.documentElement;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const key = 'speed-nexus:intro-v3';
  let seen = false;
  try { seen = sessionStorage.getItem(key) === 'seen'; } catch { /* Armazenamento opcional. */ }
  if (motion.matches || seen || location.hash || document.visibilityState === 'hidden') return;
  try { sessionStorage.setItem(key, 'seen'); } catch { /* Funciona também em arquivos locais. */ }
  root.classList.add('sn-intro');
  let stopped = false;
  const stop = () => {
    if (stopped) return;
    stopped = true;
    root.classList.remove('sn-intro');
    document.getElementById('sn-preloader')?.remove();
    document.removeEventListener('keydown', skip);
    document.removeEventListener('pointerdown', stop);
    document.removeEventListener('visibilitychange', visibility);
    motion.removeEventListener?.('change', changed);
  };
  const skip = event => { if (['Tab', 'Escape', 'Enter'].includes(event.key)) stop(); };
  const visibility = () => { if (document.visibilityState === 'hidden') stop(); };
  const changed = event => { if (event.matches) stop(); };
  document.addEventListener('keydown', skip);
  document.addEventListener('pointerdown', stop, { once: true });
  document.addEventListener('visibilitychange', visibility);
  motion.addEventListener?.('change', changed);
  // A cortina termina em 1,4 s via CSS; depois limpamos os efeitos da cascata.
  window.setTimeout(stop, 2300);
})();
