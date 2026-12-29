import { useState } from 'react';
import { Server } from 'lucide-react';

interface PhotoFrameProps {
  src: string;
  alt: string;
  aspectClass?: string;
  className?: string;
  caption?: string;
}

export function PhotoFrame({
  src,
  alt,
  aspectClass = 'aspect-[4/3]',
  className = '',
  caption,
}: PhotoFrameProps) {
  const [failed, setFailed] = useState(false);

  return (
    <figure className={`relative overflow-hidden bg-[#ECECE8] dark:bg-[#1C1F25] ${aspectClass} ${className}`}>
      {failed ? (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#646973] dark:text-[#8E94A0] p-4 text-center">
          <Server className="w-7 h-7 opacity-60" />
          <span className="text-xs font-medium">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      )}
      {caption && !failed && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/45 to-transparent px-4 pt-8 pb-3 text-xs text-white/95">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
