import {reverseString} from './reverseString.js';

test("reverseString function reverses a string", () => {
    expect(reverseString("hello")).toBe("olleh");
});