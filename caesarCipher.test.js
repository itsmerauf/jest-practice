import {caesarCipher} from './caesarCipher.js';

test("caesarCipher function shifts letters by a given number", () => {
    expect(caesarCipher("abc", 1)).toBe("bcd");
    expect(caesarCipher("xyz", 2)).toBe("zab");
    expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});