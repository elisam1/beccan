import { Maximize2, Play } from 'lucide-react';
import { GalleryItem } from '../../types/school';
import { SchoolImage } from '../common/SchoolImage';

interface GalleryCardProps {
  item: GalleryItem;
  onSelect: (item: GalleryItem) => void;
}

export function GalleryCard({ item, onSelect }: GalleryCardProps) {
  const isVideo = item.isVideo === true;
  // Extract base name from imageUrl for responsive images
  const baseName = item.baseName || (item.imageUrl ? item.imageUrl.split('/').pop()?.split('.')[0] : '');
  const imageDir = item.imageDir || '/media';

  return (
    <article className="bg-[#FFFFFF] border border-[#E8E0F0] flex flex-col group">
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="relative text-left w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9B83F] cursor-pointer"
        aria-label={`${isVideo ? 'Play' : 'Inspect'} ${item.title}`}
      >
        <SchoolImage
          src={item.imageUrl}
          alt={item.imageAlt || item.title}
          title={item.title}
          aspectRatioClass={isVideo ? 'aspect-video' : 'aspect-[4/3]'}
          imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
          responsive={!isVideo && !!baseName}
          baseName={baseName}
          imageDir={imageDir}
          width={isVideo ? 640 : 480}
          height={isVideo ? 360 : 480}
        />
        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#30203F]/95 text-[#FFFFFF] text-xs font-medium">
          {isVideo ? <Play className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          <span>{isVideo ? 'Play' : 'Inspect'}</span>
        </span>
        {isVideo && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#2A1242]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-14 h-14 rounded-full bg-[#FFFFFF]/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
              <Play className="w-7 h-7 text-[#30203F] ml-1" />
            </div>
          </div>
        )}
      </button>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#7A7082] mb-2">
            <span className="uppercase tracking-[0.14em] text-[#54247F] font-medium">
              {item.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{item.dateLabel}</span>
          </div>

          <h3 className="font-serif text-xl font-semibold text-[#30203F] leading-snug">
            {item.title}
          </h3>
        </div>
      </div>
    </article>
  );
}