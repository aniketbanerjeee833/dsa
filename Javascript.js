
// function deepCount(obj) {
//   const res=Object.values(obj)
//   console.log(res)
//   const result=res.reduce((acc,user)=>{
//   acc[user.role] = (acc[user.role] || 0) + 1;
//     return acc
//   },{})
//   console.log(result)

// }
// const users = {
//   u1: { role: "admin", active: true },
//   u2: { role: "user", active: false },
//   u3: { role: "admin", active: true },
//   u4: { role: "user", active: true },
// };
//{
  //admin: 2,
  //user: 2
//}
//deepCount(users)
// The main difference is their direction:
//  Object.entries() converts an object into an array, 
// while Object.fromEntries() converts an array (or any iterable) back into an object. 
// MDN Web Docs
// MDN Web Docs
//  +1
// Quick Comparison
// function nestedObjectsToArray(inventory) {
//   const result = Object.entries(inventory).reduce((acc, val) => {
//     acc.push({
//       item: val[0],
//       total: val[1].price * val[1].qty,
//     });
//     return acc;
//   }, []);

//   console.log(result);
// }
// const inventory = {
//   apple: { price: 10, qty: 2 },
//   banana: { price: 5, qty: 5 },
// };

// [
//   { item: "apple", total: 20 },
//   { item: "banana", total: 25 }
// ]

//nesetedObjectsToArray(inventory)

// function detectDuplicateValues(data){
//   //console.log(Object.values(data))
//   const obj={}
//   for(let val of Object.values(data)){
//   if(!obj[val]){
//     obj[val]=1
//   }else{
//     obj[val]+=1
//   }
//   }
//   const res=[];
//   //console.log(Object.entries(obj))
// for (const [key, value] of Object.entries(obj)) {
//   //console.log(value)
//   if(value>1){
//     res.push(key)
//   }
  
// }
// console.log(res)
// }
// const data = {
//   a: 1,
//   b: 2,
//   c: 1,
//   d: 3,
//   e: 2,
// };

// //[1, 2]

// detectDuplicateValues(data)

// function countOfItemsPerGroup(data){
// console.log(Object.entries(data))
// const res=Object.entries(data).reduce((acc,[i,{score,active,group}])=>{
//   acc[group]=(acc[group] || 0) + 1;
//   return acc
// },{})
// console.log(res)
// }


// function valuesOfArraysBelongingToThatGroup(data){
//    console.log(Object.entries(data))
// const res=Object.entries(data).reduce((acc,[i,{score,active,group}])=>{
//   console.log(i)
//      acc[group] = acc[group] || [];
//     acc[group].push(i);
//     return acc;

// },{})
// console.log(res)
// }
// const data = {
//   a: { score: 10, active: true, group: "A" },
//   b: { score: 20, active: false, group: "B" },
//   c: { score: 10, active: true, group: "A" }
// };
// [
//   ["a", { score: 10, active: true, group: "A" }],
//   ["b", { score: 20, active: false, group: "B" }],
//   ["c", { score: 10, active: true, group: "A" }]
// ]
// function uniqueScoresThatAreDuplicated(data){
//    console.log(Object.entries(data))
// const res=Object.entries(data).reduce((acc,[i,{score,active,group}])=>{
//   // console.log(i)
//      acc[score] = (acc[score] || 0)+1;
    
//     return acc;

// },{})
// console.log(res)
// const filteredObject =Object.entries(res).filter(([key, value]) => value > 1)
// console.log(filteredObject)
// }
// const data = {
//   a: { score: 10, active: true,  group: "X" },
//   b: { score: 20, active: false, group: "Y" },
//   c: { score: 10, active: true,  group: "X" },
//   d: { score: 30, active: true,  group: "Y" },
//   e: { score: 20, active: false, group: "X" },
// };
//countOfItemsPerGroup(data)
//valuesOfArraysBelongingToThatGroup(data)
//uniqueScoresThatAreDuplicated(data)
//[10, 20]
// {
//   X: ["a", "c", "e"],
//   Y: ["b", "d"]
// }
//Return count of items per group

//Expected output:

// {
//   X: 3,
//   Y: 2
// }
// function compressStrings(string) {

 
//   if (!string) {
//     return "";
//   }

//   let compressedString = "";
//   let count = 0;

//   for (let i = 0; i < string.length; i++) {

//     count++;

//     if (string[i] !== string[i + 1] || i === string.length - 1) {
    
//       compressedString += string[i];

     
//       compressedString += count;

  
//       count = 0;
//     }
   
//   }

//   console.log(string + " → " + compressedString);
//   return compressedString;
// }


// compressStrings("aaabbcc"); // Output: aaabbcc → a3b2c2
// compressStrings("wwwwaaadexxxxxm"); // Output: wwwwaaadexxxxxm → w4a3d1e1x5m1
// compressStrings("a"); // Output: a → a1
// const inventory = [
//   { name: "asparagus", type: "vegetables", quantity: 9 },
//   { name: "bananas", type: "fruit", quantity: 5 },
//   { name: "goat", type: "meat", quantity: 23 },
//   { name: "cherries", type: "fruit", quantity: 12 },
//   { name: "fish", type: "meat", quantity: 22 },
// ];

// // Group by 'type'
// const groupedByType = inventory.reduce((acc, item) => {
//   const key = item.type;
//   // Initialize the array if it doesn't exist
//   acc[key] = acc[key] || [];
//   acc[key].push(item);
//   return acc;
// }, {}); // Initial value is an empty object

// console.log(groupedByType);



//Flatten deeply nested object into dot notation.

//Input:
// const obj = {
//   a: 1,
//   b: {
//     c: 2,
//     d: {
//       e: 3
//     }
//   },
//   f: [1, 2, { g: 4 }]
// };
// function flatten(obj, prefix = "", res = {}) {
//   for (let key in obj) {
//     const newKey = prefix ? `${prefix}.${key}` : key;

//     if (typeof obj[key] === "object" && obj[key] !== null) {
//       flatten(obj[key], newKey, res);
//     } else {
//       res[newKey] = obj[key];
//     }
//   }
//   return res;
// }

// function groupBy(collection) {
//   return collection.reduce((acc, item) => {
//     const key = item.age;
//     acc[key] = acc[key] || [];
//     acc[key].push(item);
//     return acc;
//   }, {});
// }

// const users = [
//   { name: "A", age: 20 },
//   { name: "B", age: 20 },
//   { name: "C", age: 25 }
// ];
// groupBy(users)
// Test
//console.log(flatten(obj));


// Q1: Object → Swap Keys & Values
// Input:
// { a: 1, b: 2, c: 3 }
// Output:
// { 1: "a", 2: "b", 3: "c" }
// 🧠 Intuition
// Convert object → array → transform → rebuild
// ✅ Solution
// const obj = { a: 1, b: 2, c: 3 };

// const res = Object.fromEntries(
//   Object.entries(obj).map(([k, v]) => [v, k])
// );
// 💀 Q2: Filter Object Values (>10)
// Input:
// { a: 5, b: 15, c: 20 }
// Output:
// { b: 15, c: 20 }
// 🧠 Intuition
// Convert to entries → filter → rebuild
// ✅ Solution
// const obj = { a: 5, b: 15, c: 20 };

// const res = Object.fromEntries(
//   Object.entries(obj).filter(([_, v]) => v > 10)
// );


// 15 k salary tough job no motivation what i do? just surviving kolkata what i do? 
// age 28 gap 4 yrs after grads ............................full stack developer 


// function countActiveUsersPerGroup(data){
//   console.log(Object.entries(data))
// const res=Object.entries(data).reduce((acc,[i,{active,group}])=>{
//   // console.log(i)
//    if (!active) return acc;
//      acc[group] = acc[group] || [];
//     acc[group].push(i);
//     return acc;

// },{})
// console.log(res)
// }

// const data = {
//   a: { active: true, group: "A" },
//   b: { active: false, group: "A" },
//   c: { active: true, group: "B" }
// };

// // {
// //   A: 1,
// //   B: 1
// // }
// countActiveUsersPerGroup(data)



//  function mergeArraysOfObjectsBySum(data) {
//   const res = data.reduce((acc, curr) => {
    
//     Object.entries(curr).forEach(([key, value]) => {
//       acc[key] = (acc[key] || 0) + value;
//     });

//     return acc;
//   }, {});

//   console.log(res);
// }
// const data=[ { a: 1, b: 2 }, { a: 3, b: 1 }, { a: 2 } ] // { // a: 6, // b: 3 // }

// 🔥 When to use BOTH (Final Rule)
// ✅ Use Object.entries + reduce when:

// 👉 Input is object
// 👉 Output is something new (grouped, counted, transformed)

// function groupUsersByOrderIds(orders){

//   const res=orders.reduce((acc,curr)=>{
//     const key=curr.userId
//     if(!acc[key]) acc[key]=[]
//     acc[key].push(curr.item)
//     return acc
//   },{})
//   console.log(res)
// }


// const orders = [
//   { userId: 1, item: "A" },
//   { userId: 1, item: "B" },
//   { userId: 2, item: "C" }
// ];
// groupUsersByOrderIds(orders)

// 👉 Output:

// {
//   1: ["A", "B"],
//   2: ["C"]
// }

// function flatten(obj, parentKey = "", res = {}) {
//   Object.entries(obj).forEach(([key, value]) => {
//     const newKey = parentKey ? `${parentKey}.${key}` : key;

//     if (typeof value === "object" && value !== null) {
//       flatten(value, newKey, res); // recursion
//     } else {
//       res[newKey] = value;
//     }
//   });

//   return res;
// }

// function activeUsers(users){

//   const res=users.reduce((acc,curr)=>{
//     if(curr.active){
//       acc.push(curr.email)
//     }
//     return acc
//   },[])
// console.log(res)
// }

// const users = [
//   { name: "Alice", email: "alice@x.com", active: true  },
//   { name: "Bob",   email: "bob@x.com",   active: false },
//   { name: "Carol", email: "carol@x.com", active: true  },
//   { name: "Dave",  email: "dave@x.com",  active: false },
// ];
// ["ALICE@X.COM", "CAROL@X.COM"]
// activeUsers(users)


// function filterScores(scores){

//   //console.log(Object.entries(scores))
// Object.entries(scores).map((num)=>num.filter((value)+))
// }

// const scores = {
//   alice: 82,
//   bob:   60,
//   carol: 91,
//   dave:  74,
//   eve:   75,
// };

// // { alice: 82, carol: 91, eve: 75 }

// filterScores(scores)




// function findDuplicateObjects(users) {
//   const seen = new Set();

//   return users.reduce((acc, curr) => {
//     const key = `${curr.id}-${curr.name}`;

//     if (seen.has(key)) {
//       acc.push(curr);
//     } else {
//       seen.add(key);
//     }

//     return acc;
//   }, []);
// }
// const users = [
//   { id: 1, name: "A" },
//   { id: 2, name: "B" },
//   { id: 1, name: "A" },
//   { id: 3, name: "C" },
// ];

// console.log(findDuplicateObjects(users));

// [
//   { id: 1, name: "A" }
// ]

// function groupProducts(products) {
  
//   const res = products.reduce((acc, curr) => {
//     const key = curr.category;
//     if (!acc[key]) acc[key] = [];
//     acc[key].push(curr.name);
//     return acc;
//   }, {});
//   console.log(res);
// }
// const products = [
//   { name: "Shirt", category: "Clothes" },
//   { name: "Jeans", category: "Clothes" },
//   { name: "Phone", category: "Electronics" }
// ];

// groupProducts(products)

// function rotate(nums, k) {
//     k %= nums.length;
//     const reverse = (arr, start, end) => {
//         while (start < end) {
//             [arr[start], arr[end]] = [arr[end], arr[start]];
//             start++;
//             end--;
//         }
//     };

//     reverse(nums, 0, nums.length - 1); // 1. Reverse all
//     reverse(nums, 0, k - 1);           // 2. Reverse first k
//     reverse(nums, k, nums.length - 1); // 3. Reverse rest
// }

// Array.prototype.myMap = function (callback) {
//   const result = [];

//   for (let i = 0; i < this.length; i++) {
//     result.push(callback(this[i], i, this));
//   }

//   return result;
// };
// Array.prototype.myFilter = function (callback) {
//   const result = [];

//   for (let i = 0; i < this.length; i++) {
//     if (callback(this[i], i, this)) {
//       result.push(this[i]);
//     }
//   }

//   return result;
// };

// Array.prototype.myReduce = function (callback, initialValue) {
//   let accumulator = initialValue;
//   let startIndex = 0;

//   // If no initialValue is passed, use the first element and start at index 1
//   if (arguments.length < 2) {
//     if (this.length === 0) {
//       throw new TypeError('Reduce of empty array with no initial value');
//     }
//     accumulator = this[0];
//     startIndex = 1;
//   }

//   for (let i = startIndex; i < this.length; i++) {
//     accumulator = callback(accumulator, this[i], i, this);
//   }

//   return accumulator;
// };
