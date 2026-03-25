// 12) Inner join by id
// Join two arrays of objects on shared id property; merge fields.
// Input (JS):


const left=[{id:1,n:'a'},{id:2,n:'b'}]; const right=[{id:2,v:20},{id:1,v:10}];
function InnerJoin(left, right) {
  const result = [];

  for (let i = 0; i < left.length; i++) {
    for (let j = 0; j < right.length; j++) {
      if (left[i].id === right[j].id) {
        result.push({ ...left[i], ...right[j] });
      }
    }
  }

  return result;
}

console.log(InnerJoin(left, right));