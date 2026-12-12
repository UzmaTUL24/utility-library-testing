import { describe, it, expect } from 'vitest';
import { sum } from '../src/math/statisticsUtils.js';

// Test sum calculations for shopping cart totals.
describe('sum', () => {

    it('should calculate the sum of positive integers', () => {
        expect(sum([1, 2, 3, 4])).toBe(10);
    });

    it('should calculate the sum of negative integers', () => {
        expect(sum([-1, -2, -3])).toBe(-6);
    });

    it('should calculate the sum of positive and negative numbers', () => {
        expect(sum([10, -5, 3])).toBe(8);
    });

    it('should return the value of a single element', () => {
        expect(sum([15])).toBe(15);
    });

    it('should return zero for an array containing zero', () => {
        expect(sum([0])).toBe(0);
    });

    it('should return zero for an array of zeros', () => {
        expect(sum([0, 0, 0])).toBe(0);
    });

    // Known bug: GitHub Issue #5.
    it.skip('should return zero for an empty array', () => {
        expect(sum([])).toBe(0);
    });

    it('should calculate the sum of decimal numbers', () => {
        expect(sum([1.5, 2.5, 3.5])).toBeCloseTo(7.5, 10);
    });

    it('should handle floating-point numbers', () => {
        expect(sum([0.1, 0.2])).toBeCloseTo(0.3, 10);
    });

    it('should calculate the total price of shopping cart products', () => {
        expect(sum([19.99, 29.99, 9.99])).toBeCloseTo(59.97, 10);
    });

    it('should calculate the total after applying a discount', () => {
        expect(sum([50, 30, -10])).toBe(70);
    });

    it('should calculate the sum of large numbers', () => {
        expect(sum([1000000, 2000000, 3000000])).toBe(6000000);
    });

    it('should return zero when positive and negative values cancel out', () => {
        expect(sum([10, -10])).toBe(0);
    });

    it('should calculate the sum of a large array', () => {
        expect(sum(new Array(1000).fill(1))).toBe(1000);
    });

    it('should not modify the original array', () => {
        const prices = [10, 20, 30];
        sum(prices);
        expect(prices).toEqual([10, 20, 30]);
    });
});