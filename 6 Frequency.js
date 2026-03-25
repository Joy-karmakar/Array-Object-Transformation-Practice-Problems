// 6) Frequency map of array
// Return an object mapping element -> frequency.
// Input (JS):


const input = ['a','b','a','c','b','a'];

const freMap = arr =>
  arr.reduce((acc, val) => {
    acc[val] = (acc[val] || 0) + 1;
    return acc;
  }, {});
  console.log(freMap(input));