import { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Check,
  Gift,
  ImagePlus,
  ShoppingBag,
  Sparkles,
  Truck,
  Upload,
  X,
} from 'lucide-react';
import {
  CAPTION_ADDON_PRICE,
  CAPTION_SUGGESTIONS,
  FRAME_OPTIONS,
  ORIENTATION_OPTIONS,
  PALETTE_OPTIONS,
  PHOTO_STYLE_OPTIONS,
  PLACEMENT_OPTIONS,
  PRINT_SIZES,
  PRODUCTS,
  calculateCustomPrice,
  formatINR,
  getPaletteLabel,
  getPlacementLabel,
} from '../data/products';
import { PrintMockup } from '../components/EmbroideryPlaceholder';
import { ProductCard } from '../components/ProductCard';
import { StitchDivider } from '../components/StitchMotif';
import { useStore } from '../context/StoreContext';

const GALLERY_VIEWS = [
  { id: 'live', label: 'Live Print Preview' },
  { id: 'garland', label: 'Floral Detail' },
  { id: 'framed', label: 'Framed View' },
  { id: 'gift', label: 'Gift Wrap' },
];

const FAQS = [
  {
    q: 'What photo quality works best for embroidered prints?',
    a: 'Clear, well-lit photos where faces aren’t heavily cropped or blurry work wonderfully. Natural daylight phone photos or scanned vintage album prints both work well—we softly adjust contrast before printing.',
  },
  {
    q: 'How long does hand-embroidery and shipping take?',
    a: 'Each print is hand-embroidered with 3D flowers over 5 to 7 days. Once finished, insured courier delivery takes 2 to 3 days across India (7 to 10 days total from order to doorstep).',
  },
  {
    q: 'What is your return or damage replacement policy?',
    a: 'Because every print is custom-made from your photograph, we don’t offer returns for change of mind. However, if a print or frame arrives damaged in transit, share an unboxing photo within 48 hours and we will replace it free of charge.',
  },
];

export function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useStore();
  const fileInputRef = useRef(null);

  const product = useMemo(
    () => PRODUCTS.find((p) => p.id === id) || PRODUCTS[0],
    [id]
  );

  const [selectedSize, setSelectedSize] = useState(product.availableSizes?.[0] || 'A4');
  const [selectedOrientation, setSelectedOrientation] = useState(
    product.defaultOrientation || 'Portrait'
  );
  const [selectedPhotoStyle, setSelectedPhotoStyle] = useState(
    product.defaultPhotoStyle || 'Black and white'
  );
  const [selectedPlacement, setSelectedPlacement] = useState(
    product.defaultPlacement || 'side-bottom'
  );
  const [selectedPalette, setSelectedPalette] = useState(
    product.defaultPalette || 'rose'
  );
  const [caption, setCaption] = useState(product.defaultCaption || '');
  const [selectedFrame, setSelectedFrame] = useState(
    product.defaultFrame || 'No frame'
  );

  const [photoUrl, setPhotoUrl] = useState(null);
  const [photoName, setPhotoName] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [activeView, setActiveView] = useState('live');
  const [uploadError, setUploadError] = useState('');

  // Reset selections when navigating to a different product
  useEffect(() => {
    const initialSize = product.availableSizes?.[0] || 'A4';
    setSelectedSize(initialSize);
    setSelectedOrientation(
      initialSize === 'Wide panorama' ? 'Landscape' : product.defaultOrientation || 'Portrait'
    );
    setSelectedPhotoStyle(product.defaultPhotoStyle || 'Black and white');
    setSelectedPlacement(product.defaultPlacement || 'side-bottom');
    setSelectedPalette(product.defaultPalette || 'rose');
    setCaption(product.defaultCaption || '');
    setSelectedFrame(product.defaultFrame || 'No frame');
    setActiveView('live');
    setUploadError('');
  }, [product]);

  const isPanorama = selectedSize === 'Wide panorama';
  const effectiveOrientation = isPanorama ? 'Landscape' : selectedOrientation;

  const handleSizeChange = (sizeLabel) => {
    setSelectedSize(sizeLabel);
    if (sizeLabel === 'Wide panorama') {
      setSelectedOrientation('Landscape');
    }
    setActiveView('live');
  };

  const livePrice = useMemo(
    () =>
      calculateCustomPrice({
        sizeLabel: selectedSize,
        placementId: selectedPlacement,
        frameLabel: selectedFrame,
        caption,
      }),
    [selectedSize, selectedPlacement, selectedFrame, caption]
  );

  const handleFile = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please upload a JPG, PNG, or WEBP image file.');
      return;
    }
    setUploadError('');
    const objectUrl = URL.createObjectURL(file);
    setPhotoUrl(objectUrl);
    setPhotoName(file.name);
    setActiveView('live');
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const removePhoto = () => {
    setPhotoUrl(null);
    setPhotoName('');
    setUploadError('');
  };

  const buildCartPayload = () => ({
    productId: product.id,
    name: product.name,
    size: selectedSize,
    orientation: effectiveOrientation,
    photoStyle: selectedPhotoStyle,
    placement: selectedPlacement,
    placementLabel: getPlacementLabel(selectedPlacement),
    palette: selectedPalette,
    paletteLabel: getPaletteLabel(selectedPalette),
    seed: product.defaultSeed,
    caption: caption.trim(),
    frame: selectedFrame,
    photoUrl,
    photoName,
    motif: product.motif,
    unitPrice: livePrice,
    quantity: 1,
  });

  const handleAddToCart = () => {
    addToCart(buildCartPayload(), { openDrawer: true });
  };

  const handleBuyNow = () => {
    addToCart(buildCartPayload(), { openDrawer: false });
    navigate('/checkout');
  };

  const relatedProducts = useMemo(
    () => PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3),
    [product.id]
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-6">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-sm text-[#6E5259] hover:text-[#4A1F2B] min-h-[44px]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all designs</span>
        </Link>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Gallery + Rectangular Print Simulator */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-4">
          <div className="rounded-[2rem] bg-[#F9F2E6] border border-[#4A1F2B]/12 p-5 sm:p-8 shadow-xs">
            <div className="flex items-center justify-between gap-2 mb-4">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#4A1F2B] bg-white/90 px-3 py-1 rounded-full border border-[#4A1F2B]/12">
                <Sparkles className="w-3.5 h-3.5 text-[#C59B5F]" />
                {activeView === 'live'
                  ? photoUrl
                    ? `Live preview • ${selectedSize} ${effectiveOrientation}`
                    : 'Interactive print preview'
                  : GALLERY_VIEWS.find((v) => v.id === activeView)?.label}
              </span>

              {photoUrl && activeView === 'live' && (
                <button
                  type="button"
                  onClick={removePhoto}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#6E5259] hover:text-[#b42318] px-2.5 py-1 rounded-full bg-white/80 border border-[#4A1F2B]/10 min-h-[32px]"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Clear photo</span>
                </button>
              )}
            </div>

            <div className="min-h-[340px] sm:min-h-[410px] flex items-center justify-center py-3">
              {activeView === 'live' ? (
                <PrintMockup
                  photoUrl={photoUrl}
                  sizeLabel={selectedSize}
                  orientation={effectiveOrientation}
                  photoStyle={selectedPhotoStyle}
                  placement={selectedPlacement}
                  palette={selectedPalette}
                  seed={product.defaultSeed}
                  caption={caption}
                  frame={selectedFrame}
                  motif={product.motif}
                  size="lg"
                />
              ) : activeView === 'garland' ? (
                <PrintMockup
                  photoUrl={photoUrl}
                  sizeLabel="A4"
                  orientation="Portrait"
                  photoStyle="Black and white"
                  placement="full-border"
                  palette={selectedPalette}
                  seed={product.defaultSeed + 5}
                  caption="Hand-stitched French knots"
                  frame="No frame"
                  motif={product.motif}
                  size="lg"
                />
              ) : activeView === 'framed' ? (
                <PrintMockup
                  photoUrl={photoUrl}
                  sizeLabel={selectedSize}
                  orientation={effectiveOrientation}
                  photoStyle={selectedPhotoStyle}
                  placement={selectedPlacement}
                  palette={selectedPalette}
                  seed={product.defaultSeed}
                  caption={caption || 'Forever ♥'}
                  frame={selectedFrame === 'No frame' ? 'Light wood frame' : selectedFrame}
                  motif={product.motif}
                  size="lg"
                />
              ) : (
                <div className="w-full max-w-[330px] rounded-3xl bg-white border border-[#4A1F2B]/15 p-6 text-center space-y-4 shadow-sm">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#F2DCE0] text-[#4A1F2B] flex items-center justify-center">
                    <Gift className="w-7 h-7" />
                  </div>
                  <p className="font-display text-2xl font-semibold text-[#4A1F2B]">
                    Gift-Ready Packaging
                  </p>
                  <p className="text-xs sm:text-sm text-[#6E5259] leading-relaxed">
                    Every stitched print is cushioned in archival butter paper, tied with a maroon
                    satin ribbon, and packed in a rigid keepsake box with a handwritten note card.
                  </p>
                </div>
              )}
            </div>

            <p className="text-center text-xs text-[#6E5259] mt-3">
              {selectedSize} · {effectiveOrientation} · {selectedPhotoStyle} ·{' '}
              {getPlacementLabel(selectedPlacement)} · {getPaletteLabel(selectedPalette)} ·{' '}
              {selectedFrame}
            </p>
            <p className="text-center text-[11px] text-[#6E5259]/85 mt-1.5 italic">
              Preview is illustrative. Final embroidery is hand-stitched and may vary slightly.
            </p>
          </div>

          {/* Thumbnails */}
          <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
            {GALLERY_VIEWS.map((view) => {
              const isActive = activeView === view.id;
              return (
                <button
                  key={view.id}
                  type="button"
                  onClick={() => setActiveView(view.id)}
                  aria-pressed={isActive}
                  className={`group rounded-2xl p-2 bg-white border transition-all text-left cursor-pointer ${
                    isActive
                      ? 'border-[#4A1F2B] ring-2 ring-[#4A1F2B]/15'
                      : 'border-[#4A1F2B]/12 hover:border-[#4A1F2B]/35'
                  }`}
                >
                  <div className="aspect-square rounded-xl overflow-hidden bg-[#F9F2E6] flex items-center justify-center p-1">
                    {view.id === 'gift' ? (
                      <Gift className="w-6 h-6 text-[#4A1F2B]" />
                    ) : (
                      <PrintMockup
                        photoUrl={photoUrl}
                        sizeLabel="A4"
                        orientation="Portrait"
                        photoStyle={selectedPhotoStyle}
                        placement={view.id === 'garland' ? 'full-border' : selectedPlacement}
                        palette={selectedPalette}
                        seed={product.defaultSeed}
                        frame={view.id === 'framed' ? 'Light wood frame' : selectedFrame}
                        size="sm"
                      />
                    )}
                  </div>
                  <span className="block text-[11px] font-medium text-center text-[#2D171D] mt-1.5 truncate px-0.5">
                    {view.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Customisation Controls */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#C59B5F] font-semibold">
              {product.category}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#4A1F2B] mt-1 leading-tight">
              {product.name}
            </h1>
            <div className="flex items-baseline gap-3 mt-3">
              <span className="text-2xl sm:text-3xl font-semibold text-[#4A1F2B] tabular-nums">
                {formatINR(livePrice)}
              </span>
              <span className="text-xs text-[#6E5259]">
                Inclusive of taxes &amp; hand-embroidered florals
              </span>
            </div>
            <p className="text-sm sm:text-base text-[#6E5259] mt-3 leading-relaxed">
              {product.description}
            </p>
          </div>

          <StitchDivider />

          {/* Photo Upload Box */}
          <div className="space-y-2">
            <label
              htmlFor="photo-upload-input"
              className="block text-sm font-semibold text-[#2D171D]"
            >
              Upload your photo
            </label>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`rounded-2xl border-2 border-dashed p-5 transition-colors text-center ${
                isDragging
                  ? 'border-[#4A1F2B] bg-[#F5E6C8]/50'
                  : 'border-[#4A1F2B]/25 bg-white hover:border-[#4A1F2B]/50'
              }`}
            >
              <input
                ref={fileInputRef}
                id="photo-upload-input"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="sr-only"
              />

              {photoUrl ? (
                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={photoUrl}
                      alt="Uploaded thumbnail"
                      className={`w-12 h-12 rounded-xl object-cover border border-[#4A1F2B]/15 shrink-0 ${
                        selectedPhotoStyle === 'Black and white' ? 'grayscale' : ''
                      }`}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#2D171D] truncate">
                        {photoName || 'Uploaded photo'}
                      </p>
                      <p className="text-xs text-[#1f7a4c] inline-flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        Previewing with {getPlacementLabel(selectedPlacement)} florals
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="min-h-[44px] px-4 rounded-full border border-[#4A1F2B]/25 text-xs font-medium text-[#4A1F2B] hover:bg-[#F5E6C8]/60 shrink-0 cursor-pointer"
                  >
                    Change photo
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex flex-col items-center gap-2 py-2 cursor-pointer"
                >
                  <span className="w-12 h-12 rounded-full bg-[#F5E6C8]/75 text-[#4A1F2B] flex items-center justify-center">
                    <Upload className="w-5 h-5" />
                  </span>
                  <span className="text-sm font-medium text-[#4A1F2B]">
                    Tap to upload or drag &amp; drop a photo
                  </span>
                  <span className="text-xs text-[#6E5259]">
                    JPG, PNG or WEBP • Preview stays private in your browser
                  </span>
                </button>
              )}
            </div>

            {uploadError && (
              <p className="text-xs text-[#b42318]" role="alert">
                {uploadError}
              </p>
            )}
          </div>

          {/* 1. Print Size */}
          <fieldset className="space-y-2.5">
            <legend className="text-sm font-semibold text-[#2D171D]">1. Print size</legend>
            <div className="grid grid-cols-2 gap-2.5">
              {PRINT_SIZES.map((sizeOption) => {
                const isSelected = selectedSize === sizeOption.label;
                return (
                  <button
                    key={sizeOption.id}
                    type="button"
                    onClick={() => handleSizeChange(sizeOption.label)}
                    aria-pressed={isSelected}
                    className={`min-h-[54px] px-4 py-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#4A1F2B] bg-[#4A1F2B] text-[#F5E6C8] shadow-xs'
                        : 'border-[#4A1F2B]/18 bg-white text-[#2D171D] hover:border-[#4A1F2B]/45'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-sm font-semibold">{sizeOption.label}</span>
                      <span
                        className={`text-xs font-medium tabular-nums ${
                          isSelected ? 'text-[#DFC496]' : 'text-[#6E5259]'
                        }`}
                      >
                        {formatINR(sizeOption.basePrice)}
                      </span>
                    </div>
                    <span
                      className={`block text-[11px] mt-0.5 ${
                        isSelected ? 'text-[#F5E6C8]/80' : 'text-[#6E5259]'
                      }`}
                    >
                      {sizeOption.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 2. Orientation & 3. Photo Style */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <fieldset className="space-y-2">
              <legend className="text-sm font-semibold text-[#2D171D]">2. Orientation</legend>
              <div className="grid grid-cols-2 gap-2">
                {ORIENTATION_OPTIONS.map((orient) => {
                  const disabled = isPanorama && orient === 'Portrait';
                  const isSelected = effectiveOrientation === orient;
                  return (
                    <button
                      key={orient}
                      type="button"
                      disabled={disabled}
                      onClick={() => {
                        setSelectedOrientation(orient);
                        setActiveView('live');
                      }}
                      aria-pressed={isSelected}
                      className={`min-h-[44px] px-3 rounded-xl border text-xs sm:text-sm font-medium transition-colors ${
                        disabled
                          ? 'opacity-45 cursor-not-allowed bg-[#F9F2E6] border-[#4A1F2B]/10 text-[#6E5259]'
                          : isSelected
                          ? 'border-[#4A1F2B] bg-[#F5E6C8]/80 text-[#4A1F2B] ring-1 ring-[#4A1F2B] cursor-pointer'
                          : 'border-[#4A1F2B]/18 bg-white text-[#2D171D] hover:border-[#4A1F2B]/45 cursor-pointer'
                      }`}
                    >
                      {orient}
                    </button>
                  );
                })}
              </div>
              {isPanorama && (
                <p className="text-[11px] text-[#6E5259]">Wide panorama is landscape only.</p>
              )}
            </fieldset>

            <fieldset className="space-y-2">
              <legend className="text-sm font-semibold text-[#2D171D]">3. Photo style</legend>
              <div className="grid grid-cols-2 gap-2">
                {PHOTO_STYLE_OPTIONS.map((styleOpt) => {
                  const isSelected = selectedPhotoStyle === styleOpt;
                  return (
                    <button
                      key={styleOpt}
                      type="button"
                      onClick={() => {
                        setSelectedPhotoStyle(styleOpt);
                        setActiveView('live');
                      }}
                      aria-pressed={isSelected}
                      className={`min-h-[44px] px-3 rounded-xl border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#4A1F2B] bg-[#F5E6C8]/80 text-[#4A1F2B] ring-1 ring-[#4A1F2B]'
                          : 'border-[#4A1F2B]/18 bg-white text-[#2D171D] hover:border-[#4A1F2B]/45'
                      }`}
                    >
                      {styleOpt}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* 4. Embroidery Placement */}
          <fieldset className="space-y-2.5">
            <legend className="text-sm font-semibold text-[#2D171D]">
              4. Embroidery placement
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {PLACEMENT_OPTIONS.map((pl) => {
                const isSelected = selectedPlacement === pl.id;
                return (
                  <button
                    key={pl.id}
                    type="button"
                    onClick={() => {
                      setSelectedPlacement(pl.id);
                      setActiveView('live');
                    }}
                    aria-pressed={isSelected}
                    className={`min-h-[54px] px-4 py-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#4A1F2B] bg-[#F5E6C8]/75 text-[#4A1F2B] ring-1 ring-[#4A1F2B]'
                        : 'border-[#4A1F2B]/18 bg-white text-[#2D171D] hover:border-[#4A1F2B]/45'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold">{pl.label}</span>
                      <span className="text-[11px] font-medium text-[#6E5259] tabular-nums">
                        {pl.addOn === 0 ? 'Included' : `+${formatINR(pl.addOn)}`}
                      </span>
                    </div>
                    <span className="block text-[11px] text-[#6E5259] mt-0.5">{pl.subtitle}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 5. Flower Colours (Swatches) */}
          <fieldset className="space-y-2.5">
            <legend className="text-sm font-semibold text-[#2D171D]">5. Flower colours</legend>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {PALETTE_OPTIONS.map((pal) => {
                const isSelected = selectedPalette === pal.id;
                return (
                  <button
                    key={pal.id}
                    type="button"
                    onClick={() => {
                      setSelectedPalette(pal.id);
                      setActiveView('live');
                    }}
                    aria-pressed={isSelected}
                    className={`min-h-[64px] p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#4A1F2B] bg-[#F5E6C8]/75 text-[#4A1F2B] ring-1 ring-[#4A1F2B]'
                        : 'border-[#4A1F2B]/18 bg-white text-[#2D171D] hover:border-[#4A1F2B]/45'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-1.5" aria-hidden="true">
                      {pal.swatches.map((hex) => (
                        <span
                          key={hex}
                          className="w-4 h-4 rounded-full border border-[#2D171D]/20 shadow-2xs"
                          style={{ backgroundColor: hex }}
                        />
                      ))}
                    </div>
                    <span className="block text-sm font-semibold">{pal.label}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* 6. Caption (optional, max 40 chars, suggestion chips) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label htmlFor="print-caption" className="block text-sm font-semibold text-[#2D171D]">
                6. Caption in white margin{' '}
                <span className="font-normal text-[#6E5259]">
                  (optional · +{formatINR(CAPTION_ADDON_PRICE)})
                </span>
              </label>
              <span className="text-xs text-[#6E5259]">{caption.length}/40</span>
            </div>

            <input
              id="print-caption"
              type="text"
              maxLength={40}
              value={caption}
              onChange={(e) => {
                setCaption(e.target.value);
                setActiveView('live');
              }}
              placeholder="e.g. Forever ♥"
              className="wv-input"
            />

            <div className="flex flex-wrap gap-2 pt-0.5">
              {CAPTION_SUGGESTIONS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setCaption(chip);
                    setActiveView('live');
                  }}
                  className="min-h-[36px] px-3 rounded-full bg-[#F9F2E6] hover:bg-[#F5E6C8] border border-[#4A1F2B]/15 text-xs text-[#4A1F2B] font-medium transition-colors cursor-pointer"
                >
                  {chip}
                </button>
              ))}
              {caption && (
                <button
                  type="button"
                  onClick={() => setCaption('')}
                  className="min-h-[36px] px-3 rounded-full text-xs text-[#6E5259] hover:text-[#4A1F2B] underline underline-offset-2 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* 7. Frame */}
          <fieldset className="space-y-2.5">
            <legend className="text-sm font-semibold text-[#2D171D]">7. Frame</legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {FRAME_OPTIONS.map((frameOption) => {
                const isSelected = selectedFrame === frameOption.label;
                return (
                  <button
                    key={frameOption.id}
                    type="button"
                    onClick={() => {
                      setSelectedFrame(frameOption.label);
                      setActiveView('live');
                    }}
                    aria-pressed={isSelected}
                    className={`min-h-[54px] px-3.5 py-2.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-[#4A1F2B] bg-[#F5E6C8]/75 text-[#4A1F2B] ring-1 ring-[#4A1F2B]'
                        : 'border-[#4A1F2B]/18 bg-white text-[#2D171D] hover:border-[#4A1F2B]/45'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-sm font-semibold">{frameOption.label}</span>
                      <span className="text-[11px] font-medium text-[#6E5259] tabular-nums">
                        {frameOption.addOn === 0 ? 'Included' : `+${formatINR(frameOption.addOn)}`}
                      </span>
                    </div>
                    <span className="block text-[11px] text-[#6E5259] mt-0.5">
                      {frameOption.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Primary Actions */}
          <div className="pt-2 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleAddToCart}
                className="min-h-[50px] px-6 rounded-full border-2 border-[#4A1F2B] bg-white text-[#4A1F2B] font-medium text-sm sm:text-base inline-flex items-center justify-center gap-2 hover:bg-[#F5E6C8]/60 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to cart — {formatINR(livePrice)}</span>
              </button>

              <button
                type="button"
                onClick={handleBuyNow}
                className="min-h-[50px] px-6 rounded-full bg-[#4A1F2B] text-[#F5E6C8] font-medium text-sm sm:text-base inline-flex items-center justify-center gap-2 hover:bg-[#35141E] transition-colors shadow-sm cursor-pointer"
              >
                <ImagePlus className="w-4 h-4" />
                <span>Buy now</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 text-xs sm:text-sm text-[#4A1F2B] bg-[#F5E6C8]/50 rounded-2xl px-4 py-3 border border-[#C59B5F]/30">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Truck className="w-4 h-4 text-[#4A1F2B]" />
                Delivers in 7 to 10 days, Pan India
              </span>
              <span className="inline-flex items-center gap-1.5 text-[#6E5259]">
                <Gift className="w-4 h-4 text-[#C59B5F]" />
                Complimentary gift wrapping
              </span>
            </div>
          </div>

          {/* FAQ Accordion using native <details>/<summary> */}
          <section id="faq" aria-labelledby="product-faq-heading" className="wv-accordion pt-4">
            <h2
              id="product-faq-heading"
              className="font-display text-2xl font-semibold text-[#4A1F2B] mb-2"
            >
              Good to know
            </h2>
            {FAQS.map((faq) => (
              <details key={faq.q}>
                <summary>{faq.q}</summary>
                <div className="pb-4 pl-7 pr-2 text-sm text-[#6E5259] leading-relaxed">
                  <p>{faq.a}</p>
                </div>
              </details>
            ))}
          </section>
        </div>
      </div>

      {/* Related designs */}
      <section className="mt-16 pt-12 border-t border-[#4A1F2B]/12">
        <h2 className="font-display text-3xl font-semibold text-[#4A1F2B] mb-6">
          You may also love
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
