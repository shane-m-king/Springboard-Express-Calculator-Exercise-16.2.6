const { formatNums, calcMean, calcMedian, calcMode } = require("./functions");

describe("formatNums", () => {
  test("converts string of numbers to array", () => {
    expect(formatNums("1,2,3")).toEqual([1, 2, 3]);
  });

  test("throws error if no nums", () => {
    expect(() => formatNums("")).toThrow("nums required");
  });

  test("throws error if any element is NaN", () => {
    expect(() => formatNums("1,foo,3")).toThrow("foo is not a number");
  });
});

describe("calcMean", () => {
  test("calculates the mean properly", () => {
    expect(calcMean([1, 2, 3, 4])).toBe(2.5);
  });

  test("works with a single number", () => {
    expect(calcMean([5])).toBe(5);
  });
});

describe("calcMedian", () => {
  test("calculates median for odd length", () => {
    expect(calcMedian([1, 3, 5])).toBe(3);
  });

  test("calculates median for even length", () => {
    expect(calcMedian([1, 3, 5, 7])).toBe(4);
  });

  test("works with unsorted input", () => {
    expect(calcMedian([7, 1, 5, 3])).toBe(4);
  });

  test("works with a single number", () => {
    expect(calcMedian([5])).toBe(5);
  });
});

describe("calcMode", () => {
  test("finds mode with even number of nums", () => {
    expect(calcMode([1, 2, 2, 3])).toEqual([2]);
  });

  test("finds modes with odd number of nums", () => {
    expect(calcMode([1, 1, 2, 2, 3])).toEqual([1, 2]);
  });

  test("returns empty array if all numbers occur equally", () => {
    expect(calcMode([1, 2, 3])).toEqual([]);
  });
});
