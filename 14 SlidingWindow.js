// 14) Sliding window sums (k)
// Given k, compute sums of each contiguous window of size k.
// Input (JS):


const input = [2,1,3,4,2,1]; const k = 3;

function SlidingSum(arr, k) {
  const result = [];

  for (let i = 0; i <= arr.length - k; i++) {
    let sum = 0;

    for (let j = i; j < i + k; j++) {
      sum += arr[j];
    }

    result.push(sum);
  }

  return result;
}

console.log(SlidingSum(input, k));