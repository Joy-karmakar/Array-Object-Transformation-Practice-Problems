// 11) Cartesian product of two arrays
// Return all ordered pairs [a,b] for a A and b B.
// Input (JS):


const A = [1,2]; const B = ['x','y'];
function cartesian(A, B) {
  const result = [];

  for (let i = 0; i < A.length; i++) {
    for (let j = 0; j < B.length; j++) {
      result.push([A[i], B[j]]);
    }
  }

  return result;
}

console.log(cartesian(A, B));