const formatNums = (numsAsString) => {
  if (!numsAsString) {
    throw new Error("nums required");
  }
  const splitNums = numsAsString.split(",");
  const numsArray = splitNums.map((num) => {
    if (Number.isNaN(Number(num))) {
      throw new Error(`${num} is not a number.`);
    }
    return Number(num);
  });
  return numsArray;
};

const calcMean = (nums) => {
  let total = nums.reduce((a, b) => a + b, 0);
  return total / nums.length;
};

const calcMedian = (nums) => {
  const numsSorted = [...nums].sort((a, b) => a - b);
  return numsSorted.length % 2 === 0
    ? (numsSorted[numsSorted.length / 2 - 1] +
        numsSorted[numsSorted.length / 2]) /
        2
    : numsSorted[Math.floor(numsSorted.length / 2)];
};

const calcMode = (nums) => {
  const freqTable = {};
  nums.forEach((num) => (freqTable[num] = freqTable[num] + 1 || 1));
  let modes = [];
  let freqMax = 0;
  for (const key in freqTable) {
    if (freqTable[key] > freqMax) {
      modes = [Number(key)];
      freqMax = freqTable[key];
    } else if (freqTable[key] === freqMax) {
      modes.push(Number(key));
    }
  }
  if (modes.length === Object.keys(freqTable).length) modes = [];
  return modes;
};

module.exports = {
  formatNums,
  calcMean,
  calcMedian,
  calcMode,
};
