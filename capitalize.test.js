import {capitalize} from './capitalize.js';

test("capitelize function should capitalize the first letter of a string", () => {
    expect(capitalize("hello")).toBe("Hello");
    expect(capitalize("world")).toBe("World");
    expect(capitalize("javascript")).toBe("Javascript");
    expect(capitalize("test")).toBe("Test");
});