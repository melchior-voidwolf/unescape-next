import { test, expect } from "vitest";
import decodeEscapes from "../src/";

test("usual escape sequences", () => {
  expect(decodeEscapes("---\\0---")).toBe("---\0---");
  expect(decodeEscapes("---\\b---")).toBe("---\b---");
  expect(decodeEscapes("---\\f---")).toBe("---\f---");
  expect(decodeEscapes("---\\n---")).toBe("---\n---");
  expect(decodeEscapes("---\\r---")).toBe("---\r---");
  expect(decodeEscapes("---\\t---")).toBe("---\t---");
  expect(decodeEscapes("---\\v---")).toBe("---\v---");
  expect(decodeEscapes("---\\'---")).toBe("---'---");
  expect(decodeEscapes('---\\"---')).toBe('---"---');
  expect(decodeEscapes("---\\\\---")).toBe("---\\---");
});

test("octal escape sequences", () => {
  expect(decodeEscapes("---\\123---")).toBe("---S---");
  expect(decodeEscapes("---\\040---")).toBe("--- ---");
  expect(decodeEscapes("---\\54---")).toBe("---,---");
  expect(decodeEscapes("---\\4---")).toBe("---\u{4}---");
});

test("short hex escape sequences", () => {
  expect(decodeEscapes("---\\xAC---")).toBe("---\xAC---");
});

test("long hex escape sequences", () => {
  expect(decodeEscapes("---\\u00A9---")).toBe("---\u00A9---");
});

test("variable hex escape sequences", () => {
  expect(decodeEscapes("---\\u{A9}---")).toBe("---\u{A9}---");
  expect(decodeEscapes("---\\u{2F804}---")).toBe("---\u{2F804}---");
});

test("avoids double unescape cascade", () => {
  expect(decodeEscapes("---\\\\x41---")).toBe("---\\x41---");
  expect(decodeEscapes("---\\x5cx41---")).toBe("---\\x41---");
});

test("python hex escape sequences", () => {
  expect(decodeEscapes("---\\U000000A9---")).toBe("---\u00A9---");
  expect(decodeEscapes("---\\U0001F3B5---")).toBe("---\uD83C\uDFB5---");
});
