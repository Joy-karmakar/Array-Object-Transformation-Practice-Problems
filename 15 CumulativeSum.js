// 15) Cumulative sum
// Return prefix sums (running totals).
// Input (JS):


const input = [3,1,4,2];
const cumulative = arr => {
  let sum = 0;
  return arr.map(a => sum += a);
};

console.log(cumulative(input));
