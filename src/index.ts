const jsEscapeRegex =
  /\\(u\{([0-9A-Fa-f]+)\}|u([0-9A-Fa-f]{4})|x([0-9A-Fa-f]{2})|([1-7][0-7]{0,2}|[0-7]{2,3})|(['"tbrnfv0\\]))|\\U([0-9A-Fa-f]{8})/g;

const usualEscapeSequences: Record<string, string> = {
  "0": "\0",
  b: "\b",
  f: "\f",
  n: "\n",
  r: "\r",
  t: "\t",
  v: "\v",
  "'": "'",
  '"': '"',
  "\\": "\\",
};

const fromHex = (str: string): string =>
  String.fromCodePoint(parseInt(str, 16));

const fromOct = (str: string): string => String.fromCodePoint(parseInt(str, 8));

/* ===== 核心函数 ===== */

/**
 * 将包含转义序列的字符串还原为实际字符
 * e.g. "\\u{1F600}" → "😀"
 */
export default function decodeEscapes(input: string): string {
  return input.replace(
    jsEscapeRegex,
    (
      _,
      __,
      varHex?: string,
      longHex?: string,
      shortHex?: string,
      octal?: string,
      specialCharacter?: string,
      python?: string
    ): string => {
      if (varHex !== undefined) {
        return fromHex(varHex);
      } else if (longHex !== undefined) {
        return fromHex(longHex);
      } else if (shortHex !== undefined) {
        return fromHex(shortHex);
      } else if (octal !== undefined) {
        return fromOct(octal);
      } else if (python !== undefined) {
        return fromHex(python);
      } else {
        return usualEscapeSequences[specialCharacter as string];
      }
    }
  );
}
