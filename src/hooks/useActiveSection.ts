import { useEffect, useState } from 'react';
 
// Returns the id of the section currently in the middle of the screen.
// Pass a list of section ids that is defined OUTSIDE your component,
// so the same array is reused on every render and the effect runs once.
export default function useActiveSection(ids: string[]) {
  const [activeId, setActiveId] = useState<string | null>(null);
 
  useEffect(() => {
    // Older browsers (and the test environment) lack IntersectionObserver.
    // Then we simply don't highlight anything: the nav still works.
    if (!('IntersectionObserver' in window)) return undefined;
 
    // The section the observer last saw crossing the middle band
    let observedId: string | null = null;
 
    // The last section can be too short to ever reach the middle of the
    // screen. So when the page is scrolled all the way down, we highlight
    // the last section; otherwise we go with what the observer saw.
    function update() {
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      setActiveId(atBottom ? ids[ids.length - 1] : observedId);
    }
 
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) observedId = entry.target.id;
        });
        update();
      },
      // Only a thin band across the middle of the screen counts as "here"
      { rootMargin: '-45% 0px -50% 0px' },
    );
 
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
 
    // passive: tells the browser this listener never blocks scrolling
    window.addEventListener('scroll', update, { passive: true });
 
    // Cleanup: stop watching when the component goes away
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', update);
    };
  }, [ids]);
 
  return activeId;
}
 