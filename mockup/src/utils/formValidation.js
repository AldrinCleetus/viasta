/**
 * Post-interaction validation & consistent ARIA error announcement helper.
 * Defers error feedback until blur, change, or submit, and links data-error IDs
 * into aria-describedby only while a field is invalid.
 */
export function attachFormValidationAria(formEl) {
  if (!formEl) return () => {};

  const supportsUserInvalid =
    typeof CSS !== 'undefined' &&
    CSS.supports &&
    CSS.supports('selector(:user-invalid)');

  const dirtyState = new WeakMap();
  const flagged = new WeakSet();
  const announced = new WeakSet();

  let announcer = document.getElementById('wv-form-live-announcer');
  if (!announcer) {
    announcer = document.createElement('div');
    announcer.id = 'wv-form-live-announcer';
    announcer.setAttribute('aria-live', 'polite');
    announcer.className = 'visually-hidden';
    document.body.append(announcer);
  }

  let announceTimer;
  let announcedField;

  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy
      .querySelectorAll('[role="img"][aria-label]')
      .forEach((n) => n.replaceWith(`${n.getAttribute('aria-label')}: `));
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceError = (el) => {
    const error = el.dataset.error ? document.getElementById(el.dataset.error) : null;
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    window.clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = window.setTimeout(() => {
      announcer.textContent = label + spokenText(error);
    }, 500);
  };

  const syncControl = (el, shouldAnnounce = false) => {
    if (!el.matches?.('input, select, textarea') || !el.checkValidity) return;

    let isInvalid = false;
    if (supportsUserInvalid) {
      isInvalid = el.matches(':user-invalid');
    } else {
      const st = dirtyState.get(el);
      if (st?.hasBlurred && st?.hasInteracted) {
        isInvalid = !el.validity.valid;
        el.classList.toggle('user-invalid-fallback', isInvalid);
        el.classList.toggle('user-valid-fallback', !isInvalid);
      }
    }

    if (isInvalid) {
      if (shouldAnnounce && !announced.has(el)) {
        announceError(el);
        announced.add(el);
      }
      el.setAttribute('aria-invalid', 'true');
      linkError(el, true);
      flagged.add(el);
    } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      if (announcedField === el) {
        window.clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  formEl.querySelectorAll('input, select, textarea').forEach((el) => {
    syncControl(el);
  });

  const onBlur = (e) => {
    const el = e.target;
    if (!el.checkValidity) return;
    const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
    st.hasBlurred = true;
    dirtyState.set(el, st);
    syncControl(el, true);
  };

  const onInput = (e) => {
    const el = e.target;
    if (!el.checkValidity) return;
    const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
    st.hasInteracted = true;
    dirtyState.set(el, st);
    if (el.hasAttribute('aria-invalid')) syncControl(el, false);
  };

  const onChange = (e) => {
    const el = e.target;
    if (!el.checkValidity) return;
    const st = dirtyState.get(el) || { hasInteracted: false, hasBlurred: false };
    st.hasInteracted = true;
    dirtyState.set(el, st);
    syncControl(el, true);
  };

  const onInvalid = (e) => {
    const el = e.target;
    dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
    announced.add(el);
    syncControl(el, false);
  };

  const onReset = () => {
    window.setTimeout(() => {
      [...formEl.elements].forEach((el) => {
        dirtyState.delete(el);
        el.classList?.remove('user-invalid-fallback', 'user-valid-fallback');
        syncControl(el, false);
      });
    });
  };

  formEl.addEventListener('blur', onBlur, true);
  formEl.addEventListener('input', onInput);
  formEl.addEventListener('change', onChange, true);
  formEl.addEventListener('invalid', onInvalid, true);
  formEl.addEventListener('reset', onReset, true);

  return () => {
    window.clearTimeout(announceTimer);
    formEl.removeEventListener('blur', onBlur, true);
    formEl.removeEventListener('input', onInput);
    formEl.removeEventListener('change', onChange, true);
    formEl.removeEventListener('invalid', onInvalid, true);
    formEl.removeEventListener('reset', onReset, true);
  };
}
