'use client';
// Свайпер на Embla: свайп пальцем, стрілки, точки. Все в межах контейнера — нічого не вилазить за екран.
// slide — ширина слайда (CSS), напр. '86%' на телефоні; desk — ширина на десктопі.
import { Children, useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';

export default function Carousel({ children, slide = '86%', desk = '32%', gap = 12, loop = false, dots = true, label = 'Слайди', className = '', tone = 'light' }) {
  const [ref, api] = useEmblaCarousel({ align: 'start', loop, containScroll: 'trimSnaps', dragFree: false });
  const [idx, setIdx] = useState(0);
  const [snaps, setSnaps] = useState([]);
  const [can, setCan] = useState({ prev: false, next: false });

  const sync = useCallback((a) => {
    setIdx(a.selectedScrollSnap());
    setSnaps(a.scrollSnapList());
    setCan({ prev: a.canScrollPrev(), next: a.canScrollNext() });
  }, []);
  useEffect(() => {
    if (!api) return;
    sync(api);
    api.on('select', sync).on('reInit', sync);
    return () => { api.off('select', sync).off('reInit', sync); };
  }, [api, sync]);

  const items = Children.toArray(children);
  return (
    <div className={`car car--${tone} ${className}`} style={{ '--slide': slide, '--desk': desk, '--gap': `${gap}px` }} role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="car__viewport" ref={ref}>
        <div className="car__track">
          {items.map((c, i) => <div key={i} className="car__slide" role="group" aria-roledescription="slide" aria-label={`${i + 1} з ${items.length}`}>{c}</div>)}
        </div>
      </div>
      {snaps.length > 1 && (
        <div className="car__ui">
          {dots && (
            <div className="car__dots">
              {snaps.map((_, i) => <button key={i} className={i === idx ? 'is-on' : ''} onClick={() => api?.scrollTo(i)} aria-label={`До слайда ${i + 1}`} />)}
            </div>
          )}
          <div className="car__arrows">
            <button onClick={() => api?.scrollPrev()} disabled={!can.prev && !loop} aria-label="Назад">←</button>
            <button onClick={() => api?.scrollNext()} disabled={!can.next && !loop} aria-label="Вперед">→</button>
          </div>
        </div>
      )}
    </div>
  );
}
