// 4) Extract both diagonals
// Return main and anti diagonal elements from an N×N matrix.
// Input (JS):


const input = [[1,2,3],[4,5,6],[7,8,9]];

const diagonals = m => ({
  mainDiagonal: m.map((row, i) => row[i]),
  antiDiagonal: m.map((row, i) => row[m.length - 1 - i])
});

console.log(diagonals(input));