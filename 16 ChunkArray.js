// 16) Chunk array
// Split array into chunks of size n (last may be smaller).
// Input (JS):


const input = [1,2,3,4,5]; const n = 2;
const chunk = (arr, n) =>
  arr.reduce((acc, val, i) => {
    if (i % n === 0) acc.push([]);
    acc[acc.length - 1].push(val);
    return acc;
  }, []);

console.log(chunk(input, 2));