export const cleanNumberInput = (value: number): number => {
  let cleanedValue = Math.round(value);
  if (cleanedValue < 0) cleanedValue = 0;
  return cleanedValue || 0;
};
