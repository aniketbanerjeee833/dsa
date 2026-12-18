// function minOperations(n) {
//     return Math.floor((n * n) / 4);
// }
// function findElementsOccuring(arr){
//     let map = new Map();
//     for(let i=0;i<arr.length;i++){
//         if(map.has(arr[i])){
//             map.set(arr[i],map.get(arr[i])+1)
//         }
//         else{
//             map.set(arr[i],1)
//         }
//     }
//     let arr=[]
//     for(let [key,value] of map){
//         if(value===1){
//             arr.push(key)
//         }
//     }
// }

//Minimum removals
// function minimumRemovals(arr, k) {

//     arr.sort((a, b) => a - b);

//     let left = 0;
//     let maxWindow = 0;

//     for (let right = 0; right < arr.length; right++) {

//         while (
//             arr[right] - arr[left] > k
//         ) {
//             left++;
//         }

//         maxWindow = Math.max(
//             maxWindow,
//             right - left + 1
//         );
//     }

//     return arr.length - maxWindow;
// }
// function mergeSort(arr) {
//   if (arr.length <= 1) return arr;

//   const mid = Math.floor(arr.length / 2);
//   const left = mergeSort(arr.slice(0, mid));
//   const right = mergeSort(arr.slice(mid));

//   return merge(left, right);
// }

// function merge(left, right) {
//   let result = [], i = 0, j = 0;
//   while (i < left.length && j < right.length) {
//     if (left[i] < right[j]) result.push(left[i++]);
//     else result.push(right[j++]);
//   }
//   return [...result, ...left.slice(i), ...right.slice(j)];
// }
// function searchInRotatedArray(ARR, VAL) {
//     let left = 0;
//     let right = ARR.length - 1;

//     while (left <= right) {
//         let mid = Math.floor(left + (right - left) / 2);

//         // If the element is found, return YES
//         if (ARR[mid] === VAL) {
//             return "YES";
//         }

//         // Handle duplicates: if left, mid, and right are identical,
//         // we cannot tell which side is sorted, so we shrink the boundaries.
//         if (ARR[left] === ARR[mid] && ARR[mid] === ARR[right]) {
//             left++;
//             right--;
//             continue;
//         }

//         // Check if the left half is sorted
//         if (ARR[left] <= ARR[mid]) {
//             // Check if VAL lies within the sorted left half
//             if (VAL >= ARR[left] && VAL < ARR[mid]) {
//                 right = mid - 1; // Search left
//             } else {
//                 left = mid + 1;  // Search right
//             }
//         } 
//         // Otherwise, the right half must be sorted
//         else {
//             // Check if VAL lies within the sorted right half
//             if (VAL > ARR[mid] && VAL <= ARR[right]) {
//                 left = mid + 1;  // Search right
//             } else {
//                 right = mid - 1; // Search left
//             }
//         }
//     }

//     // If the loop finishes without finding the value, return NO
//     return "NO";
// }

// // === Example Usage ===

// const VAL = 4;

// console.log(searchInRotatedArray(ARR, VAL)); // Output: "YES"

// const VAL2 = 5;
// console.log(searchInRotatedArray(ARR, VAL2)); // Output: "NO"
// function maxSubArrayOptimal(nums) {
//     let maxSum = nums[0];
//     let currentSum = nums[0];

//     for (let i = 1; i < nums.length; i++) {
//         // Decide: add to the running sum, or start a new subarray
//         currentSum = Math.max(nums[i], currentSum + nums[i]);
        
//         // Update the global maximum
//         maxSum = Math.max(maxSum, currentSum);
//     }
//     return maxSum;
// }

// // Example usage:
// const nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4];
// console.log(maxSubArrayOptimal(nums)); // Output: 6
