import {calculator} from './calculator.js';

test("add function", () => {
    expect(calculator.add(2, 3)).toBe(5);
});

test("subtract function", () => {
    expect(calculator.subtract(5, 3)).toBe(2);
});

test("multiply function", () => {
    expect(calculator.multiply(2, 3)).toBe(6);
});

test("divide function", () => {
    expect(calculator.divide(6, 3)).toBe(2);
});