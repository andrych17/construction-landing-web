import { LuPause, LuPlay } from 'react-icons/lu';
import { useLanguage } from '@/context/LanguageContext';

interface SlideControlsProps {
  count: number;
  active: number;
  paused: boolean;
  onSelect: (index: number) => void;
  onTogglePause: () => void;
}

/** Dots and a pause button for a photo card that changes by itself. The dots look small; the area you tap is 24 x 44. */
export function SlideControls({ count, active, paused, onSelect, onTogglePause }: SlideControlsProps) {
  const { t } = useLanguage();
  const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400';

  return (
    <div className="absolute bottom-0 right-2 z-10 flex items-center">
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onSelect(i)}
          aria-label={`${t('Foto', 'Photo')} ${i + 1} ${t('dari', 'of')} ${count}`}
          aria-current={i === active ? 'true' : undefined}
          className={`group/dot flex h-11 min-w-6 cursor-pointer items-center justify-center ${focusRing}`}
        >
          <span
            className={`h-2 rounded-full transition-all ${
              i === active ? 'w-5 bg-amber-400' : 'w-2 bg-white/60 group-hover/dot:bg-white'
            }`}
          />
        </button>
      ))}
      <button
        type="button"
        onClick={onTogglePause}
        aria-label={paused ? t('Putar foto otomatis', 'Play photos') : t('Jeda foto otomatis', 'Pause photos')}
        className={`flex h-11 w-11 cursor-pointer items-center justify-center text-white/80 hover:text-white motion-reduce:hidden ${focusRing}`}
      >
        {paused ? <LuPlay className="h-4 w-4" /> : <LuPause className="h-4 w-4" />}
      </button>
    </div>
  );
}
