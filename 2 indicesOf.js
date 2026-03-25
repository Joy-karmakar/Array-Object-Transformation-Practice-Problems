// 2) Indices of 1s (per row)
// For each row, return the indexes where the value is 1.
// Input (JS):


const input = [[0,1,1,0,0],[1,0,1,0,1],[0,0,1,1,0]];

const IndicesOf = arr =>
  arr.map(row => row.map((v, i) => v === 1 ? i : -1).filter(i => i !== -1));

console.log(IndicesOf(input));