import { describe, it, expect } from 'vitest';
import { multiply } from '../src/math/basicMathUtils.js';

// Test multiplication for product price calculations.
describe('multiply', () => {

    it('should multiply two positive integers', () => {
        expect(multiply(4, 5)).toBe(20);
    });

    it('should multiply a positive and a negative integer', () => {
        expect(multiply(4, -5)).toBe(-20);
    });

    it('should multiply two negative integers', () => {
        expect(multiply(-4, -5)).toBe(20);
    });

    it('should return zero when the first number is zero', () => {
        expect(multiply(0, 5)).toBe(0);
    });

    it('should return zero when the second number is zero', () => {
        expect(multiply(5, 0)).toBe(0);
    });

    it('should return zero when both numbers are zero', () => {
        expect(multiply(0, 0)).toBe(0);
    });

    it('should return the original number when multiplied by one', () => {
        expect(multiply(15, 1)).toBe(15);
    });

    it('should multiply two decimal numbers', () => {
        expect(multiply(2.5, 1.5)).toBeCloseTo(3.75, 10);
    });

    it('should multiply a decimal and an integer', () => {
        expect(multiply(2.5, 4)).toBe(10);
    });

    it('should calculate the total price of three products', () => {
        expect(multiply(19.99, 3)).toBeCloseTo(59.97, 10);
    });

    it('should calculate the price of a low-cost product', () => {
        expect(multiply(0.1, 3)).toBeCloseTo(0.3, 10);
    });

    it('should calculate the total price of a large order', () => {
        expect(multiply(250, 1000)).toBe(250000);
    });

    it('should produce the same result when operands are reversed', () => {
        expect(multiply(4, 7)).toBe(multiply(7, 4));
    });

    it('should return NaN when one operand is NaN', () => {
        expect(multiply(NaN, 5)).toBeNaN();
    });

    it('should handle multiplication with Infinity', () => {
        expect(multiply(Infinity, 2)).toBe(Infinity);
    });
});