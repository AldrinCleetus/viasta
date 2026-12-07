import { useEffect, useRef, useCallback } from 'react';

export function SwipeDrawer({
  open,
  onClose,
  side = 'left',
  ariaLabel,
  children,
}) {
  const dialogRef = useRef(null);
  const scrollerRef = useRef(null);
  const sheetRef = useRef(null);
  const hasEnteredRef = useRef(false);
  const isOpeningRef = useRef(false);

  const slideOut = useCallback(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !dialog.open || !scroller) return;

    const closedLeft = side === 'left' ? scroller.scrollWidth - scroller.clientWidth : 0;
    scroller.scrollTo({ left: closedLeft, behavior: 'auto' });

    // If the sheet never entered or reduced-motion/instant scroll already put it off-screen, close immediately
    window.setTimeout(() => {
      if (dialog.open && !hasEnteredRef.current) {
        dialog.close();
        onClose?.();
      }
    }, 350);
  }, [onClose, side]);

  // Open / close synchronization with React prop
  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    if (!dialog || !scroller) return;

    let cancelled = false;

    const runOpen = async () => {
      if (dialog.open) return;
      hasEnteredRef.current = false;
      isOpeningRef.current = true;
      dialog.showModal();

      const supportsInitialTarget =
        typeof CSS !== 'undefined' &&
        CSS.supports &&
        CSS.supports('scroll-initial-target', 'nearest');

      if (!supportsInitialTarget) {
        const closedLeft = side === 'left' ? scroller.scrollWidth - scroller.clientWidth : 0;
        scroller.scrollTo({ left: closedLeft, behavior: 'instant' });
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve))
        );
      }

      if (cancelled) return;
      const openLeft = side === 'left' ? 0 : scroller.scrollWidth - scroller.clientWidth;
      scroller.scrollTo({ left: openLeft, behavior: 'auto' });

      // Clear opening guard after the slide-in begins
      window.setTimeout(() => {
        isOpeningRef.current = false;
      }, 250);
    };

    if (open) {
      runOpen();
    } else if (dialog.open) {
      slideOut();
    }

    return () => {
      cancelled = true;
    };
  }, [open, side, slideOut]);

  // IntersectionObserver + scroll-driven backdrop fallback + light-dismiss + Escape
  useEffect(() => {
    const dialog = dialogRef.current;
    const scroller = scrollerRef.current;
    const sheet = sheetRef.current;
    if (!dialog || !scroller || !sheet) return;

    const visibleThreshold = Math.min(0.05, 1 / Math.max(window.innerWidth, 320));

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        if (!entry) return;

        if (entry.intersectionRatio >= visibleThreshold) {
          hasEnteredRef.current = true;
          isOpeningRef.current = false;
        } else if (
          entry.intersectionRatio < visibleThreshold &&
          dialog.open &&
          hasEnteredRef.current &&
          !isOpeningRef.current
        ) {
          hasEnteredRef.current = false;
          dialog.close();
          onClose?.();
        }
      },
      { root: dialog, threshold: [visibleThreshold, 1] }
    );

    observer.observe(sheet);

    const supportsTimeline =
      typeof CSS !== 'undefined' &&
      CSS.supports &&
      CSS.supports('animation-timeline: scroll()');

    const handleScroll = () => {
      if (supportsTimeline || !sheet.offsetWidth) return;
      const maxScroll = Math.max(1, scroller.scrollWidth - scroller.clientWidth);
      const ratio =
        side === 'left'
          ? 1 - scroller.scrollLeft / maxScroll
          : scroller.scrollLeft / maxScroll;
      const clamped = Math.max(0, Math.min(1, ratio));
      dialog.style.setProperty('--drawer-backdrop', String(clamped));
    };

    if (!supportsTimeline) {
      scroller.addEventListener('scroll', handleScroll, { passive: true });
    }

    const handleDialogClick = (event) => {
      if (!sheet.contains(event.target)) {
        slideOut();
      }
    };

    const handleCancel = (event) => {
      if (event.cancelable) {
        event.preventDefault();
        slideOut();
      } else {
        hasEnteredRef.current = false;
        onClose?.();
      }
    };

    dialog.addEventListener('click', handleDialogClick);
    dialog.addEventListener('cancel', handleCancel);

    return () => {
      observer.disconnect();
      if (!supportsTimeline) {
        scroller.removeEventListener('scroll', handleScroll);
      }
      dialog.removeEventListener('click', handleDialogClick);
      dialog.removeEventListener('cancel', handleCancel);
    };
  }, [onClose, side, slideOut]);

  return (
    <dialog
      ref={dialogRef}
      aria-label={ariaLabel}
      className={`Drawer ${side === 'right' ? 'Drawer--right' : 'Drawer--left'}`}
    >
      <div ref={scrollerRef} className="Drawer-scroller">
        <div
          ref={sheetRef}
          className={`Drawer-sheet ${
            side === 'right'
              ? 'border-l border-[#4A1F2B]/15 shadow-2xl'
              : 'border-r border-[#4A1F2B]/15 shadow-2xl'
          }`}
        >
          {children}
        </div>
      </div>
    </dialog>
  );
}
