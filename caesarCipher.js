function shiftChar(code, base, shift) {
  const position = code - base;
  const newPosition = ((position + shift) % 26 + 26) % 26;
  return String.fromCharCode(newPosition + base);
}

export function caesarCipher(str, shift) {
  let ciphered = "";

  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    const code = str.charCodeAt(i);
    if (char >= "a" && char <= "z") {
      ciphered += shiftChar(code, 97, shift);
    } else if (char >= "A" && char <= "Z") {
      ciphered += shiftChar(code, 65, shift);
    } else {
      ciphered += char;
    }
  }

  return ciphered;
}
