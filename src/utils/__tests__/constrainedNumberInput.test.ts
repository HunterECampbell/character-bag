import { constrainedNumberInput } from '../constrainedNumberInput';

describe('utils/constrainedNumberInput', () => {
  describe('#constrainedNumberInput', () => {
    it('Returns max value if original value is less than the min', () => {
      const min = -10;

      expect(constrainedNumberInput({ value: -20, min })).toBe(min);
    });

    it('Returns max value if original value is greater than the max', () => {
      const max = 10;

      expect(constrainedNumberInput({ value: 20, max })).toBe(max);
    });

    it('Defaults to a min of 0', () => {
      expect(constrainedNumberInput({ value: -10 })).toBe(0);
    });

    it('Defaults to a max of Infinity', () => {
      expect(constrainedNumberInput({ value: Infinity })).toBe(Infinity);
    });
  });
});
