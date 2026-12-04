import { useEffect, useRef, useState, type ReactNode } from 'react';
// Fades its children in the first time they scroll into view.
// If the browser can't watch scrolling, content is simply shown.
function Reveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(() => !('IntersectionObserver' in window));

  useEffect(() => {
    if (shown) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect(); // only animate once
        }
      },
      { threshold: 0.15 },
    );
    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, [shown]);

  return (
    <div ref={ref} className={shown ? 'reveal is-visible' : 'reveal'}>
      {children}
    </div>
  );
}

export default Reveal;
