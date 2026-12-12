import { describe, it, expect } from 'vitest';
import { isEmpty } from '../src/arrays/basicArrayUtils.js';

// Test empty array detection for shopping carts.
describe('isEmpty', () => {

    it('should return true for an empty array', () => {
        expect(isEmpty([])).toBe(true);
    });

    it('should return false for an array with one element', () => {
        expect(isEmpty([1])).toBe(false);
    });

    it('should return false for an array with multiple elements', () => {
        expect(isEmpty([1, 2, 3])).toBe(false);
    });

    it('should return false for an array containing strings', () => {
        expect(isEmpty(['apple', 'banana'])).toBe(false);
    });

    it('should return false for an array containing zero', () => {
        expect(isEmpty([0])).toBe(false);
    });

    it('should return false for an array containing null', () => {
        expect(isEmpty([null])).toBe(false);
    });

    it('should return false for an array containing undefined', () => {
        expect(isEmpty([undefined])).toBe(false);
    });

    it('should return false for an array containing an empty string', () => {
        expect(isEmpty([''])).toBe(false);
    });

    it('should return false for an array containing false', () => {
        expect(isEmpty([false])).toBe(false);
    });

    it('should return false for a nested empty array', () => {
        expect(isEmpty([[]])).toBe(false);
    });

    it('should detect a shopping cart containing a product', () => {
        const cart = [{ id: 1, price: 19.99, quantity: 2 }];
        expect(isEmpty(cart)).toBe(false);
    });

    it('should detect an empty cart after removing a product', () => {
        const cart = [{ id: 1, quantity: 1 }];
        cart.pop();
        expect(isEmpty(cart)).toBe(true);
    });

    it('should return false for a sparse array', () => {
        expect(isEmpty(new Array(3))).toBe(false);
    });

    it('should not modify the original array', () => {
        const cart = [1, 2, 3];
        isEmpty(cart);
        expect(cart).toEqual([1, 2, 3]);
    });
});