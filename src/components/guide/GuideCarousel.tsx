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
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mobile, setMobile] = useState(() => matchMedia('(max-width: 639px)').matches);
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Snap geometry comes from the rendered cards (including RTL and text zoom).
  function position() {
    const el = track.current;
    if (!el) return;
    const stride = Math.abs(el.children[1].getBoundingClientRect().x - el.children[0].getBoundingClientRect().x);
    if (!stride) return;
    const max = el.scrollWidth - el.clientWidth;
    const last = Math.min(categories.length - 1, Math.round(max / stride));
    const index = Math.max(0, Math.min(last, Math.round(Math.abs(el.scrollLeft) / stride)));
    return { el, stride, max, last, index };
  }

  function goTo(index: number) {
    const geometry = position();
    if (!geometry) return;
    const { el, stride, max, last } = geometry;
    const next = Math.max(0, Math.min(last, index));
    el.scrollTo({ left: Math.min(max, next * stride) * (el.dir === 'rtl' ? -1 : 1), behavior: 'auto' });
  }

  function move(step: number) {
    const geometry = position();
    if (!geometry) return;
    const { index, last } = geometry;
    goTo((index + step + last + 1) % (last + 1));
  }

  useEffect(() => {
    const el = track.current!;
    let frame = 0;
    const sync = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setActive(position()?.index ?? 0));
    };
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    el.addEventListener('scroll', sync, { passive: true });
    sync();
    return () => {
      observer.disconnect();
      el.removeEventListener('scroll', sync);
      cancelAnimationFrame(frame);
    };
  }, [dir]);

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(motion.matches);
    const phone = matchMedia('(max-width: 639px)');
    const updatePhone = () => setMobile(phone.matches);
    phone.addEventListener('change', updatePhone);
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
      phone.removeEventListener('change', updatePhone);
    };
  }, []);

  useEffect(() => {
    if (paused || hovered || reduced || !visible) return;
    const timer = window.setInterval(() => move(1), mobile ? 5500 : 6500);
    return () => window.clearInterval(timer);
  }, [paused, hovered, reduced, visible, mobile]);

  return (
    <section className="max-w-[1120px] mx-auto px-4" aria-labelledby="categories-heading"
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}
      onFocus={(event) => {
        if (event.target.matches(':focus-visible') && !event.target.closest('[data-rotation-control]')) setPaused(true);
      }}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <h2 id="categories-heading" className="text-xl font-bold m-0">
          {t('home.browseByCategory', 'تصفّح الدليل حسب التصنيف')}
        </h2>
        <div className="category-controls flex gap-2 print:hidden">
          {!reduced && (
            <button type="button" aria-controls="categories" data-rotation-control
              aria-label={paused ? t('carousel.play', 'استئناف التمرير التلقائي') : t('carousel.pause', 'إيقاف التمرير التلقائي')}
              onClick={() => { setHovered(false); setPaused(value => !value); }}>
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
      <div className="category-pagination print:hidden" dir={dir}>
        {categories.map(([key], index) => (
          <button key={key} type="button" aria-controls="categories"
            aria-label={categoryMeta[key].label} aria-current={active === index ? 'true' : undefined}
            onFocus={() => setPaused(true)}
            onClick={() => { setPaused(true); goTo(index); }}>
            <span aria-hidden="true" />
          </button>
        ))}
      </div>
      <Link to="/guide" className="mt-3 inline-flex items-center gap-2 font-bold text-primary underline underline-offset-4">
        {t('home.openFullGuide', 'فتح الدليل الكامل')} <ForwardArrow className="w-4 h-4" />
      </Link>
    </section>
  );
}
