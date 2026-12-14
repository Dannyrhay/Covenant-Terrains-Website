import { useEffect, useState } from 'react';

export function useEstateIntro() {
  const dialog = document.getElementById('estate-intro');
  const [open, setOpen] = useState(() => Boolean(dialog?.open));

  useEffect(() => {
    if (!dialog || !open) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    function finished() {
      dialog.classList.remove('intro-leaving');
      setOpen(false);
    }
    function close() { dialog.close(); }
    const elapsed = performance.now() - Number(dialog.dataset.started);
    const fade = window.setTimeout(() => dialog.classList.add('intro-leaving'), Math.max(0, 3200 - elapsed));
    const end = window.setTimeout(close, Math.max(0, 4000 - elapsed));
    dialog.addEventListener('close', finished);
    motion.addEventListener('change', close);
    return () => {
      clearTimeout(fade);
      clearTimeout(end);
      dialog.removeEventListener('close', finished);
      motion.removeEventListener('change', close);
    };
  }, [dialog, open]);

  return { open };
}
