// 5) Zero compression (remove zeros)
// Remove all zero values from each row (keep order).
// Input (JS):


const input = [[0,0,1,0,2,0],[3,0,0,4,0,0],[0,5,0,0,6,0]];

const removeZero = arr => arr.map(row => row.filter(j => j !== 0));
console.log(removeZero(input));