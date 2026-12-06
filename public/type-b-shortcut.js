document.addEventListener(
  'keydown',
  (event) => {
    if (
      event.code !== 'F8' ||
      event.repeat ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey
    ) {
      return;
    }

    const activeElement = document.activeElement;
    if (
      activeElement instanceof HTMLInputElement ||
      activeElement instanceof HTMLTextAreaElement
    ) {
      if (activeElement.disabled || activeElement.readOnly) return;

      const start = activeElement.selectionStart ?? activeElement.value.length;
      const end = activeElement.selectionEnd ?? activeElement.value.length;
      const valueSetter = Object.getOwnPropertyDescriptor(
        Object.getPrototypeOf(activeElement),
        'value',
      )?.set;

      if (!valueSetter) return;

      event.preventDefault();
      valueSetter.call(
        activeElement,
        `${activeElement.value.slice(0, start)}b${activeElement.value.slice(end)}`,
      );
      if (activeElement.selectionStart !== null) {
        activeElement.setSelectionRange(start + 1, start + 1);
      }
      activeElement.dispatchEvent(
        new InputEvent('input', {
          bubbles: true,
          inputType: 'insertText',
          data: 'b',
        }),
      );
      return;
    }

    if (activeElement instanceof HTMLElement && activeElement.isContentEditable) {
      event.preventDefault();
      document.execCommand('insertText', false, 'b');
    }
  },
  true,
);
