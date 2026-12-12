import { describe, it, expect } from 'vitest';
import { isInteger } from '../src/validation/numberValidationUtils.js';

// Test integer validation for product quantities.
describe('isInteger', () => {

    it('should accept a positive integer', () => {
        expect(isInteger(5)).toBe(true);
    });

    it('should accept a negative integer', () => {
        expect(isInteger(-5)).toBe(true);
    });

    it('should accept zero', () => {
        expect(isInteger(0)).toBe(true);
    });

    it('should accept a whole number written as a decimal', () => {
        expect(isInteger(5.0)).toBe(true);
    });

    it('should reject a positive decimal number', () => {
        expect(isInteger(2.5)).toBe(false);
    });

    it('should reject a negative decimal number', () => {
        expect(isInteger(-2.5)).toBe(false);
    });

    it('should reject a numeric string', () => {
        expect(isInteger('5')).toBe(false);
    });

    it('should reject NaN', () => {
        expect(isInteger(NaN)).toBe(false);
    });

    it('should reject Infinity', () => {
        expect(isInteger(Infinity)).toBe(false);
    });

    it('should reject null', () => {
        expect(isInteger(null)).toBe(false);
    });

    it('should reject undefined', () => {
        expect(isInteger(undefined)).toBe(false);
    });

    it('should reject a Boolean value', () => {
        expect(isInteger(true)).toBe(false);
    });

    it('should reject an empty string', () => {
        expect(isInteger('')).toBe(false);
    });

    it('should reject an array containing an integer', () => {
        expect(isInteger([5])).toBe(false);
    });

    it('should accept the maximum safe integer', () => {
        expect(isInteger(Number.MAX_SAFE_INTEGER)).toBe(true);
    });
});