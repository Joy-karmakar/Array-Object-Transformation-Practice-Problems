// 1) Group consecutive 1's lengths (per row)
// Return lengths of each consecutive run of 1s for every row.
// Input (JS):


const input = [
[1,1,0,0,1],[0,1,1,1,0,1],[1,0,0,1,1,1]
];

const groupOnes = arr =>
  arr.map(row => {
    let res = [], count = 0;
    for (let n of row) {
      if (n === 1) count++;
      else if (count) { res.push(count); count = 0; }
    }
    if (count) res.push(count);
    return res;
  });

console.log(groupOnes(input));