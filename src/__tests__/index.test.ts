import { hello, add } from "../index";

describe("Basic functionality", () => {
  test("hello function returns greeting", () => {
    expect(hello("World")).toBe("Hello, World!");
  });

  test("add function adds two numbers", () => {
    expect(add(2, 3)).toBe(5);
  });
});
