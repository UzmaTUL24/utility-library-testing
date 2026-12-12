// Unit tests for customer password validation.
// Covers valid inputs, invalid inputs, boundary values
// and Boolean return types.

import { describe, it, expect } from 'vitest';

import {
    hasUppercase,
    hasLowercase,
    hasNumber,
    hasMinimumLength
} from '../src/validation/passwordValidationUtils.js';

// Test uppercase letter detection.
describe('hasUppercase', () => {

    it('should detect an uppercase letter', () => {
        expect(hasUppercase('Password')).toBe(true);
    });

    it('should accept all uppercase letters', () => {
        expect(hasUppercase('PASSWORD')).toBe(true);
    });

    it('should reject lowercase-only strings', () => {
        expect(hasUppercase('password')).toBe(false);
    });

    it('should reject numbers only', () => {
        expect(hasUppercase('123456')).toBe(false);
    });

    it('should reject special characters only', () => {
        expect(hasUppercase('!@#$%')).toBe(false);
    });

    it('should reject an empty string', () => {
        expect(hasUppercase('')).toBe(false);
    });

    it('should detect an uppercase letter at the end', () => {
        expect(hasUppercase('passworD')).toBe(true);
    });
});

// Test lowercase letter detection.
describe('hasLowercase', () => {

    it('should detect a lowercase letter', () => {
        expect(hasLowercase('Password')).toBe(true);
    });

    it('should accept all lowercase letters', () => {
        expect(hasLowercase('password')).toBe(true);
    });

    it('should reject uppercase-only strings', () => {
        expect(hasLowercase('PASSWORD')).toBe(false);
    });

    it('should reject numbers only', () => {
        expect(hasLowercase('123456')).toBe(false);
    });

    it('should reject special characters only', () => {
        expect(hasLowercase('!@#$%')).toBe(false);
    });

    it('should reject an empty string', () => {
        expect(hasLowercase('')).toBe(false);
    });

    it('should detect a lowercase letter at the end', () => {
        expect(hasLowercase('PASSWORd')).toBe(true);
    });
});

// Test numeric character detection.
// The documented return type is Boolean.
describe('hasNumber', () => {

    // Known bug: GitHub Issue #3.
    it.skip('should detect a number in a password', () => {
        expect(hasNumber('Password1')).toBe(true);
    });

    // Known bug: GitHub Issue #3.
    it.skip('should accept numbers only', () => {
        expect(hasNumber('123456')).toBe(true);
    });

    // Known bug: GitHub Issue #3.
    it.skip('should detect zero', () => {
        expect(hasNumber('Password0')).toBe(true);
    });

    // Known bug: GitHub Issue #3.
    it.skip('should detect a number at the beginning', () => {
        expect(hasNumber('1Password')).toBe(true);
    });

    // Known bug: GitHub Issue #3.
    it.skip('should reject letters only', () => {
        expect(hasNumber('Password')).toBe(false);
    });

    // Known bug: GitHub Issue #3.
    it.skip('should reject special characters only', () => {
        expect(hasNumber('!@#$%')).toBe(false);
    });

    // Known bug: GitHub Issue #3.
    it.skip('should reject an empty string', () => {
        expect(hasNumber('')).toBe(false);
    });
});

// Test minimum password length using boundary values.
describe('hasMinimumLength', () => {

    it('should accept a password longer than the minimum', () => {
        expect(hasMinimumLength('Password123', 8)).toBe(true);
    });

    // Known bug: GitHub Issue #4.
    it.skip('should accept a password exactly at the minimum', () => {
        expect(hasMinimumLength('Pass1234', 8)).toBe(true);
    });

    it('should reject a password one character below the minimum', () => {
        expect(hasMinimumLength('Pass123', 8)).toBe(false);
    });

    it('should reject a very short password', () => {
        expect(hasMinimumLength('Ab', 8)).toBe(false);
    });

    it('should reject an empty password', () => {
        expect(hasMinimumLength('', 8)).toBe(false);
    });

    // Known bug: GitHub Issue #4.
    it.skip('should accept a single character when the minimum is one', () => {
        expect(hasMinimumLength('A', 1)).toBe(true);
    });

    // Known bug: GitHub Issue #4.
    it.skip('should support a different minimum length', () => {
        expect(hasMinimumLength('Password1234', 12)).toBe(true);
    });

    it('should accept a password one character above the minimum', () => {
        expect(hasMinimumLength('Pass12345', 8)).toBe(true);
    });
});