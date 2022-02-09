function resizeTextForClassOfElements(
  elements,
  minSize = 20, // minimum font size in pixels
  maxSize = 48, // minimum font size in pixels
  step = 1,
  unit = "px"
) {
  const isOverflown = ({ clientHeight, scrollHeight }) =>
    scrollHeight > clientHeight;

  elements.forEach((el) => {
    let i = minSize;
    let overflow = false;

    const parent = el.parentNode;

    while (!overflow && i < maxSize) {
      el.style.fontSize = `${i}${unit} !important`;
      overflow = isOverflown(parent);

      if (!overflow) i += step;
    }

    // revert to last state where no overflow happened
    el.style.fontSize = `${i - step}${unit}`;
  });
}

export default resizeTextForClassOfElements;
