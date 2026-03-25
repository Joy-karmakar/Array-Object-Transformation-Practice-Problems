// 3) Row and column sums
// Compute row sums and column sums for a 2D array.
// Input (JS):


const input = [[1,2,3],[4,5,6],[7,8,9]];


const sum1 = matrix => ({
  rowSum: matrix.map(r => r.reduce((a, b) => a + b, 0)),
  colSum: matrix[0].map((_, i) =>
    matrix.reduce((sum, row) => sum + row[i], 0))
});

console.log(sum1(input));