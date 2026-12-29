import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Bug, Microscope, Pause, Play, ScanSearch, Waypoints } from 'lucide-react';
import { useI18n } from '../../i18n/I18nProvider';
import { BackArrow, ForwardArrow } from '../ui/DirIcon';

const categories = [
  ['basics', BookOpen], ['viral', Waypoints], ['bacterial', Microscope],
  ['parasitic', Bug], ['lookalikes', ScanSearch],
] as const;

export function GuideCarousel() {
  const { t, dir, content: { categoryMeta } } = useI18n();
  const track = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Use the actual snap positions, including after a swipe, zoom or resize.
  function move(step: number) {
    const el = track.current;
    if (!el) return;
    const stride = Math.abs(el.children[1].getBoundingClientRect().x - el.children[0].getBoundingClientRect().x);
    if (!stride) return;
    const last = Math.round((el.scrollWidth - el.clientWidth) / stride);
    const next = (Math.round(Math.abs(el.scrollLeft) / stride) + step + last + 1) % (last + 1);
    el.scrollTo({ left: next * stride * (el.dir === 'rtl' ? -1 : 1), behavior: 'auto' });
  }

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(motion.matches);
    motion.addEventListener('change', update);
    let inView = false;
    const sync = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(track.current!);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', sync);
      motion.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    if (paused || hovered || reduced || !visible) return;
    const timer = window.setInterval(() => move(1), 6500);
    return () => window.clearInterval(timer);
  }, [paused, hovered, reduced, visible]);

  return (
    <section className="max-w-[1120px] mx-auto px-4" aria-labelledby="categories-heading"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={(event) => {
        if (event.target.matches(':focus-visible')) setPaused(true);
      }}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <h2 id="categories-heading" className="text-xl font-bold m-0">
          {t('home.browseByCategory', 'تصفّح الدليل حسب التصنيف')}
        </h2>
        <div className="category-controls flex gap-2 print:hidden">
          {!reduced && (
            <button type="button" aria-controls="categories"
              aria-label={paused ? t('carousel.play', 'استئناف التمرير التلقائي') : t('carousel.pause', 'إيقاف التمرير التلقائي')}
              onClick={() => { setHovered(false); setPaused(!paused); }}>
              {paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
            </button>
          )}
          {([-1, 1] as const).map((step) => (
            <button key={step} type="button" aria-controls="categories"
              aria-label={step < 0 ? t('carousel.prev', 'التصنيف السابق') : t('carousel.next', 'التصنيف التالي')}
              onFocus={() => setPaused(true)}
              onClick={() => { setPaused(true); move(step); }}>
              {step < 0 ? <BackArrow /> : <ForwardArrow />}
            </button>
          ))}
        </div>
      </div>
      <div id="categories" ref={track} dir={dir} className="category-track"
        onFocus={() => setPaused(true)} onPointerDown={() => setPaused(true)}
        onWheel={() => setPaused(true)}>
        {categories.map(([key, Icon]) => {
          const meta = categoryMeta[key];
          return (
            <Link key={key} to={`/guide?category=${key}`} className="category-card"
              style={{ '--ink': meta.colorVar } as CSSProperties}>
              <span className="flex items-center justify-between mb-4" aria-hidden>
                <span className="category-symbol"><Icon size={26} /></span>
                <ForwardArrow className="w-5 h-5 text-primary" />
              </span>
              <strong className="block text-lg leading-snug mb-2">{meta.label}</strong>
              <span className="block text-text-muted text-[0.92rem] leading-relaxed">{meta.description}</span>
            </Link>
          );
        })}
      </div>
      <Link to="/guide" className="mt-3 inline-flex items-center gap-2 font-bold text-primary underline underline-offset-4">
        {t('home.openFullGuide', 'فتح الدليل الكامل')} <ForwardArrow className="w-4 h-4" />
      </Link>
    </section>
  );
}
