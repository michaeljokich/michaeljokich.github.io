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

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      // Only a thin band across the middle of the screen counts as "here"
      { rootMargin: '-45% 0px -50% 0px' },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Cleanup: stop watching when the component goes away
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}
