// 9) Sum by group
// Group by a key and compute sum of a numeric field per group.
// Input (JS):



const input = [{dept:'it',cost:10},{dept:'hr',cost:5},{dept:'it',cost:7}];
function SumByGroup(arr) {
  const result = {};

  for (let i = 0; i < arr.length; i++) {
    const obj = arr[i];

    if (result[obj.dept]) {
      result[obj.dept] += obj.cost;
    } else {
      result[obj.dept] = obj.cost;
    }
  }

  return result;
}

console.log(SumByGroup(input));