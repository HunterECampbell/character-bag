export const constrainedNumberInput = ({
  value,
  min,
  max,
}: {
  value: number;
  min?: number;
  max?: number;
}): number => {
  const newMin = min ? min : 0;
  const newMax = max ? max : Infinity;
  let newValue = value;

  if (value < newMin) newValue = newMin;
  if (value > newMax) newValue = newMax;

  return newValue;
};
