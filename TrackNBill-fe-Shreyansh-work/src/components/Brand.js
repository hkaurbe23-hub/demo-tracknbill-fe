import React from 'react';

export default function Brand({ className = '', vertical = false }) {
  const rootClass = vertical ? `flex flex-col items-center gap-2 ${className}` : `flex items-center gap-3 ${className}`;
  const imgWrapClass = vertical ? 'relative h-12 w-12 overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-lg shadow-black/30 bg-white/5 backdrop-blur-sm' : 'relative h-14 w-14 overflow-hidden rounded-2xl ring-1 ring-white/10 shadow-lg shadow-black/30 bg-white/5 backdrop-blur-sm';
  const textClass = vertical ? 'text-xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-sky-500 to-purple-500 drop-shadow-[0_0_6px_rgba(99,102,241,0.35)]' : 'text-2xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-sky-500 to-purple-500 drop-shadow-[0_0_6px_rgba(99,102,241,0.35)]';

  return (
    <div className={rootClass}>
      <div className={imgWrapClass}>
        <img
          src="/assets/28fbaedc-2a7b-471e-98e5-3d2882f3117d.png"
          alt="TrackNBill logo"
          className="h-full w-full object-contain"
          loading="eager"
          decoding="async"
        />
      </div>
      <span className={textClass}>
        TrackNBill
      </span>
    </div>
  );
}
