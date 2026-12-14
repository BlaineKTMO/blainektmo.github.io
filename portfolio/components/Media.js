// One media slot: looping video, image, or click-to-load YouTube.
// Every item carries alt text. Under prefers-reduced-motion, videos don't autoplay:
// they show their poster with controls, so playing is the visitor's choice.
import { useEffect, useRef, useState } from 'react';
import { Play } from './Icons';

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return reduced;
}

function LoopVideo({ src, poster, alt }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (reduced) v.pause();
    else v.play().catch(() => {});
  }, [reduced]);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="metadata"
      controls={reduced}
      aria-label={alt}
      title={alt}
    />
  );
}

function YouTube({ id, poster, title }) {
  const [on, setOn] = useState(false);
  if (on) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
      />
    );
  }
  return (
    <button type="button" className="yt" onClick={() => setOn(true)} aria-label={`Play ${title}`}>
      <img src={poster || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt={`Still from ${title}`} loading="lazy" />
      <span className="play" aria-hidden="true">
        <Play /> Watch the video
      </span>
    </button>
  );
}

export default function Media({ item, className = '', eager = false }) {
  if (!item) return null;
  const style = item.ratio ? { aspectRatio: item.ratio } : undefined;
  let inner;
  if (item.type === 'youtube') inner = <YouTube id={item.id} poster={item.poster} title={item.title} />;
  else if (item.type === 'video') inner = <LoopVideo src={item.src} poster={item.poster} alt={item.alt} />;
  else inner = <img src={item.src} alt={item.alt} loading={eager ? 'eager' : 'lazy'} />;
  return (
    <div className={`media ${className}`} style={style}>
      {inner}
    </div>
  );
}
