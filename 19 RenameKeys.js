// 19) Rename keys
// Rename object keys using a mapping table.
// Input (JS):


const obj = {first_name:'Ada', last_name:'Lovelace'}; 
const map = {first_name:'firstName', last_name:'lastName'};
function RenameKeys(obj, map) {
  const result = {};

  for (let key in obj) {
    const newKey = map[key] || key;
    result[newKey] = obj[key];
  }

  return result;
}
console.log(RenameKeys(obj, map))