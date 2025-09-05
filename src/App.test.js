import { calculateRewardPoints } from './utils/rewardCalculator';

describe('Reward Calculator', () => {
  test('calculates points correctly for amount over $100', () => {
    expect(calculateRewardPoints(120)).toBe(90); // 20*2 + 50*1
  });

  test('calculates points correctly for amount between $50-$100', () => {
    expect(calculateRewardPoints(75)).toBe(25); // 25*1
  });

  test('calculates 0 points for amount under $50', () => {
    expect(calculateRewardPoints(30)).toBe(0);
  });

  test('handles edge cases', () => {
    expect(calculateRewardPoints(50)).toBe(0);
    expect(calculateRewardPoints(100)).toBe(50);
    expect(calculateRewardPoints(0)).toBe(0);
    expect(calculateRewardPoints(-10)).toBe(0);
  });

  test('handles fractional amounts', () => {
    expect(calculateRewardPoints(120.75)).toBe(91); // Floor calculation
    expect(calculateRewardPoints(75.99)).toBe(25);
  });
});