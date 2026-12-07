import { useState } from 'react';
import { EmbroideryBorder } from './EmbroideryBorder';

function PortraitSilhouette({ motif = 'couple', isMonochrome = true }) {
  const stroke = isMonochrome ? '#4E4B4C' : '#5C3B43';
  const fillSoft = isMonochrome ? 'rgba(90, 88, 90, 0.14)' : 'rgba(197, 155, 95, 0.22)';

  if (motif === 'family') {
    return (
      <svg viewBox="0 0 140 110" className="w-3/4 max-w-[140px] opacity-75" fill="none" aria-hidden="true">
        <circle cx="42" cy="36" r="10" stroke={stroke} strokeWidth="1.7" fill={fillSoft} />
        <circle cx="70" cy="31" r="11" stroke={stroke} strokeWidth="1.7" fill={fillSoft} />
        <circle cx="98" cy="37" r="10" stroke={stroke} strokeWidth="1.7" fill={fillSoft} />
        <path d="M24 88c2-18 10-26 18-26s15 8 17 26" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
        <path d="M51 88c2-20 10-28 19-28s17 8 19 28" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
        <path d="M81 88c2-17 9-25 17-25s15 8 17 25" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 130 110" className="w-3/4 max-w-[130px] opacity-75" fill="none" aria-hidden="true">
      <circle cx="50" cy="37" r="11.5" stroke={stroke} strokeWidth="1.7" fill={fillSoft} />
      <circle cx="80" cy="39" r="11" stroke={stroke} strokeWidth="1.7" fill={fillSoft} />
      <path d="M30 88c2-19 11-27 20-27s17 8 18 27" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
      <path d="M62 88c2-18 10-25 18-25s17 7 19 25" stroke={stroke} strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Renders a white-bordered rectangular photo print (or uploaded photo) with
 * Embroidered 3D floral stitching overlaid on the edges/garland, optional script caption,
 * and optional outer frame (No frame, Light wood frame, White frame).
 */
export function PrintMockup({
  photoUrl,
  sizeLabel = 'A4',
  orientation = 'Portrait',
  photoStyle = 'Black and white',
  placement = 'side-bottom',
  palette = 'rose',
  seed = 1,
  caption = '',
  frame = 'No frame',
  motif = 'couple',
  size = 'lg',
  rotated = false,
  className = '',
}) {
  const isMono = photoStyle === 'Black and white';
  const isPanorama = sizeLabel === 'Wide panorama';
  const effectiveOrientation = isPanorama ? 'Landscape' : orientation;

  const borderOrientKey = isPanorama
    ? 'panorama'
    : effectiveOrientation === 'Landscape'
    ? 'landscape'
    : 'portrait';

  const aspectClass = isPanorama
    ? 'aspect-[16/9]'
    : effectiveOrientation === 'Landscape'
    ? 'aspect-[4/3]'
    : 'aspect-[3/4]';

  const frameClass =
    frame === 'Light wood frame'
      ? 'print-frame-wood'
      : frame === 'White frame'
      ? 'print-frame-white'
      : 'print-frame-none';

  const isThumb = size === 'sm';
  const isCard = size === 'md';

  const widthClass = isThumb
    ? effectiveOrientation === 'Landscape'
      ? 'w-16'
      : 'w-14'
    : isCard
    ? 'w-full max-w-[230px]'
    : isPanorama
    ? 'w-full max-w-[390px]'
    : effectiveOrientation === 'Landscape'
    ? 'w-full max-w-[360px]'
    : 'w-full max-w-[300px] sm:max-w-[320px]';

  const paddingClass = isThumb ? 'p-1 pb-2' : isCard ? 'p-2.5 pb-4' : 'p-3.5 sm:p-4 pb-6 sm:pb-7';

  return (
    <div
      className={`mx-auto transition-all duration-300 ${widthClass} ${
        rotated ? 'rotate-[3.2deg] hover:rotate-[1.5deg]' : ''
      } ${className}`}
    >
      <div
        className={`print-paper ${frameClass} ${paddingClass} rounded-[4px] transition-all duration-300`}
        style={isThumb && frame !== 'No frame' ? { borderWidth: '4px' } : undefined}
      >
        {/* Printed photo area */}
        <div
          className={`relative w-full ${aspectClass} overflow-hidden bg-gradient-to-br ${
            isMono
              ? 'from-[#EAEAEA] via-[#D8D7D7] to-[#C2C0C1]'
              : 'from-[#F4E6D8] via-[#E8D5C5] to-[#D8BFA9]'
          }`}
        >
          {photoUrl ? (
            <img
              src={photoUrl}
              alt="Custom photo print preview with embroidered flowers"
              className={`w-full h-full object-cover transition-all duration-300 ${
                isMono ? 'grayscale contrast-105' : ''
              }`}
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center relative">
              {/* Subtle photographic paper vignette */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-radial from-transparent via-transparent to-black/10 pointer-events-none"
              />
              {!isThumb && <PortraitSilhouette motif={motif} isMonochrome={isMono} />}
            </div>
          )}

          {/* Seeded 3D French-knot embroidery overlay */}
          <EmbroideryBorder
            placement={placement}
            palette={palette}
            seed={seed}
            density={isThumb ? 0.65 : 1}
            orientation={borderOrientKey}
            className="absolute inset-0 w-full h-full"
          />
        </div>

        {/* Bottom white margin with script caption */}
        {!isThumb && (
          <div className="pt-2.5 min-h-[28px] flex items-center justify-center px-2">
            {caption ? (
              <p
                className={`font-script text-[#2D171D] text-center leading-tight truncate max-w-full ${
                  isCard ? 'text-base' : 'text-xl sm:text-2xl'
                }`}
              >
                {caption}
              </p>
            ) : (
              <span className="text-[10px] tracking-[0.18em] uppercase text-[#6E5259]/55">
                White Viasta
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Gallery image slot that checks /gallery/work-N.jpg and smoothly falls back
 * to a seeded EmbroideryBorder print placeholder until real photos are added.
 */
export function GalleryImageSlot({ index, placement, palette, seed, caption }) {
  const [imgError, setImgError] = useState(false);
  const src = `/gallery/work-${index}.jpg`;

  return (
    <div className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#F9F2E6] border border-[#4A1F2B]/10 p-2.5 flex items-center justify-center shadow-xs">
      {!imgError ? (
        <img
          src={src}
          alt={caption}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-300"
        />
      ) : (
        <PrintMockup
          placement={placement}
          palette={palette}
          seed={seed}
          caption={caption}
          photoStyle="Black and white"
          size="md"
          className="group-hover:scale-[1.03] transition-transform duration-300"
        />
      )}
    </div>
  );
}
