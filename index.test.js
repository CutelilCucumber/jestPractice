import { capitalize, reverseString, calculator, caesarCipher, analyzeArray } from "./index.js";

it ("Capitalize happy path", () =>
    expect(capitalize("happy path")).toMatch("Happy path"));

it ("Capitalize non-string", () =>
    expect(() => capitalize(5)).toThrow(Error))

it ("reverseString happy path", () =>
    expect(reverseString("Happy path")).toMatch("htap yppaH"));

it ("reverseString non-string", () =>
    expect(() => reverseString(true)).toThrow());

it ("calculator add", () =>
    expect(calculator().add(4, 5)).toBe(9));

it ("calculator subtract", () =>
    expect(calculator().subtract(5, 4)).toBe(1));

it ("calculator multiply", () =>
    expect(calculator().multiply(2, 3)).toBe(6));

it ("calculator divide", () =>
    expect(calculator().divide(6, 3)).toBe(2));

it ("calculator divide close", () =>
    expect(calculator().divide(7, 2)).toBeCloseTo(3.5));

it ("calculator missing num", () =>
    expect(() => calculator().multiply(2)).toThrow());

it ("calculator non-number", () =>
    expect(() => calculator().add("yes", true)).toThrow());

it ("caesarCipher happy path", () =>
    expect(caesarCipher("lmnop", 3)).toMatch("opqrs"));

it ("caesarCipher no shift", () =>
    expect(caesarCipher("lmnop")).toMatch("lmnop"));

it ("caesarCipher wrapping", () =>
    expect(caesarCipher("xyz", 3)).toMatch("abc"));

it ("caesarCipher case preservation", () =>
    expect(caesarCipher('HeLLo', 3)).toMatch("KhOOr"));

it ("caesarCipher punctuation", () =>
    expect(caesarCipher('Hello, World!', 3)).toMatch("Khoor, Zruog!"));

it ("caesarCipher non-string", () =>
    expect(() => caesarCipher(6, 3)).toThrow());

it ("analyze happy path", () =>
    expect(analyzeArray([1,4,6,9,21,14])).toEqual(
        { average: 9.166666666666666, min: 1, max: 21, length: 6 })
    );

it ("analyze ignores non-numbers", () =>
    expect(analyzeArray([5,null,7,undefined,3,"foo", true])).toEqual(
        { average: 5, min: 3, max: 7, length: 3 })
    );

it ("analyze empty", () =>
    expect(() => analyzeArray()).toThrow());

it ("analyze only non-num", () =>
    expect(() => analyzeArray([undefined, null, "false", "true", "foo"])).toThrow());