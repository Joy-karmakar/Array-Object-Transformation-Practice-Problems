// 8) Group by key
// Group objects by a key and return a map key -> array of items.
// Input (JS):



const input = [{cat:'a',v:1},{cat:'b',v:2},{cat:'a',v:3}];
const groupBy = (arr, key) =>
  arr.reduce((acc, obj) => {
    (acc[obj[key]] ||= []).push(obj);
    return acc;
  }, {});

  console.log(groupBy(input, 'cat'));