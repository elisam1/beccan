import { ChevronLeft, ChevronRight, X, Play } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { GalleryItem } from '../../types/school';
import { SchoolImage } from '../common/SchoolImage';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}: GalleryLightboxProps) {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const activeItem = isOpen ? items[activeIndex] : null;
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        const prev = (activeIndex - 1 + items.length) % items.length;
        onChangeIndex(prev);
      } else if (event.key === 'ArrowRight') {
        const next = (activeIndex + 1) % items.length;
        onChangeIndex(next);
      } else if (event.key === ' ' && activeItem?.isVideo) {
        event.preventDefault();
        toggleVideoPlayback();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex, activeItem]);

  // Pause video when lightbox closes or item changes
  useEffect(() => {
    if (videoRef.current && (!isOpen || !activeItem?.isVideo)) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, [isOpen, activeItem, activeIndex]);

  if (!isOpen || activeIndex === null || !activeItem) return null;

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % items.length);
  };

  const toggleVideoPlayback = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {
          // Autoplay was prevented, user needs to click play button
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleVideoClick = () => {
    toggleVideoPlayback();
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
  };

  const isVideo = activeItem.isVideo === true;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#2A1242]/90 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={`Gallery viewer: ${activeItem.title}`}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FAF9FC] border border-[#E8E0F0] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between px-5 py-3.5 bg-[#30203F] text-[#FAF9FC]">
          <p className="text-xs uppercase tracking-[0.16em] text-[#E9B83F] tabular-nums">
            {isVideo ? 'Video' : 'Photo'} {activeIndex + 1} of {items.length} · {activeItem.category}
          </p>
          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center text-[#FAF9FC] hover:text-[#E9B83F] transition-colors cursor-pointer"
            aria-label="Close lightbox"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto flex-1">
          <div className="bg-[#2A1242] relative">
            {isVideo ? (
              <div className="relative w-full aspect-video max-h-[56vh] mx-auto">
                <video
                  ref={videoRef}
                  src={activeItem.videoUrl}
                  poster={activeItem.videoPoster}
                  className="w-full h-full object-contain bg-[#2A1242]"
                  onClick={handleVideoClick}
                  onEnded={handleVideoEnded}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  playsInline
                  controls
                />
                {!isPlaying && (
                  <button
                    type="button"
                    onClick={handleVideoClick}
                    className="absolute inset-0 flex items-center justify-center bg-[#2A1242]/60 hover:bg-[#2A1242]/80 transition-colors cursor-pointer"
                    aria-label="Play video"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#FFFFFF]/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
                      <Play className="w-8 h-8 text-[#30203F] ml-1" />
                    </div>
                  </button>
                )}
              </div>
            ) : (
              <SchoolImage
                src={activeItem.imageUrl}
                alt={activeItem.imageAlt || activeItem.title}
                title={activeItem.title}
                aspectRatioClass="aspect-[16/10] max-h-[56vh] mx-auto"
                imgClassName="object-contain bg-[#2A1242]"
              />
            )}
          </div>

          <div className="p-6 sm:p-7 space-y-3">
            <h3 className="font-serif text-2xl font-semibold text-[#30203F]">
              {activeItem.title}
            </h3>
            <p className="text-xs text-[#7A7082] pt-2 border-t border-[#E8E0F0]">
              {activeItem.dateLabel}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between px-5 py-3 bg-[#F3F0F6] border-t border-[#E8E0F0]">
          <button
            type="button"
            onClick={handlePrev}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 bg-[#FFFFFF] border border-[#D4C8E0] text-sm font-medium text-[#30203F] hover:border-[#54247F] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>
          <span className="hidden sm:inline text-xs text-[#7A7082]">
            Use arrow keys to navigate, Space to play/pause video, Esc to close
          </span>
          <button
            type="button"
            onClick={handleNext}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2 bg-[#FFFFFF] border border-[#D4C8E0] text-sm font-medium text-[#30203F] hover:border-[#54247F] transition-colors cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}