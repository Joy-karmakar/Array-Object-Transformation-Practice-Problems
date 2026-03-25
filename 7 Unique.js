// 7) Unique by key (dedupe objects)
// Remove duplicate objects by a specific key (e.g., id). Keep first occurrence.
// Input (JS):


const input = [{id:1,name:'x'},{id:2,name:'y'},{id:1,name:'z'}];
const UniqueById = arr => {
  const seen = new Set();
  return arr.filter(obj => {
    if (seen.has(obj.id)) return false;
    seen.add(obj.id);
    return true;
  });
};
console.log(UniqueById(input));