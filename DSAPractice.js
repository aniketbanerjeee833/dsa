// void pushZeroesEnd(int *input, int size)
// {
//     vector<int> temp;   // declaration

//     for(int i = 0; i < size; i++)
//     {
//         if(input[i] != 0)
//         {
//             temp.push_back(input[i]);
//         }
//     }
// }
// /**
//  * @param {number[]} nums
//  * @param {number} k
//  * @return {number}
//  */
// What old prefix sum would make
// currSum - oldPrefix = k ?

// var subarraySum = function(nums, k) {
//     let count = 0;
//     let currentSum = 0;
    
//     // Map to store {prefixSum: frequency}
//     // We initialize with {0: 1} to account for a prefix sum that directly equals k from the start
//     const prefixSumMap = new Map();
//     prefixSumMap.set(0, 1);

//     for (let i = 0; i < nums.length; i++) {
//         currentSum += nums[i];

//         // Check if we've seen (currentSum - k) before
//         const diff = currentSum - k;
//         if (prefixSumMap.has(diff)) {
//             count += prefixSumMap.get(diff);
//         }

//         // Add the currentSum to the map, or increment its frequency if it already exists
//         if (prefixSumMap.has(currentSum)) {
//             prefixSumMap.set(currentSum, prefixSumMap.get(currentSum) + 1);
//         } else {
//             prefixSumMap.set(currentSum, 1);
//         }
//     }

//     return count;
// };

// function findSubarray(arr, target) {

//     let map = new Map();

//     let currSum = 0;

//     map.set(0, -1);

//     for (let i = 0; i < arr.length; i++) {

//         currSum += arr[i];

//         let need = currSum - target;

//         if (map.has(need)) {

//             return [map.get(need) + 1,i];
//         }

//         if (!map.has(currSum)) {map.set(currSum, i);}
//     }

//     return [-1, -1];
// }
// // Example usage:
// console.log(subarraySum([1, 1, 1], 2)); // Output: 2
// console.log(subarraySum([1, 2, 3], 3)); // Output: 2

// function longestSubarrayWithSumk(arr, k) {
//         let maxLength = 0;
//         let sum = 0;
//         let start = 0;
    
//         for (let end = 0; end < arr.length; end++) {
//             sum += arr[end];
    
//             while (sum > k) {
//                 sum -= arr[start];
//                 start++;
//             }
    
//             maxLength = Math.max(maxLength, end - start + 1);
//         }
    
//         return maxLength;
//     }
// function removeDuplicates(nums) {
//   let i = 0;

//   for (let j = 1; j < nums.length; j++) {
//     if (nums[j] !== nums[i]) {
//       nums[++i] = nums[j];
//     }
//   }

//   return i + 1;
// }


// let s = "geeksforgeeks";
// longestSubstiringWithoutRepeting(s);
// output ksforge

// function longestSubstringWithoutRepeating(str) {
//     let left = 0;
//     let maxLength = 0;
//     let map = new Map();

//     for (let right = 0; right < str.length; right++) {
//         let char = str[right];

//         // If character already exists, move left pointer
//         if (map.has(char) && map.get(char) >= left) {
//             left = map.get(char) + 1;
//         }

//         // Store latest index of character
//         map.set(char, right);

//         // Update max length
//         maxLength = Math.max(maxLength, right - left + 1);
//     }

//     return maxLength;
// }

// function longestSubstringWithKUniqueCharacters(str, k) {
//     let left = 0;
//     let maxLength = 0;
//     let map = new Map();

//     for (let right = 0; right < str.length; right++) {
//         let char = str[right];

//         // Increase frequency
//         map.set(char, (map.get(char) || 0) + 1);

//         // Shrink window if unique chars > k
//         while (map.size > k) {
//             let leftChar = str[left];

//             map.set(leftChar, map.get(leftChar) - 1);

//             // ✅ remove from map when count becomes 0
//             if (map.get(leftChar) === 0) {
//                 map.delete(leftChar);
//             }

//             left++;
//         }

//         // Update max length
//         maxLength = Math.max(maxLength, right - left + 1);
//     }

//     return maxLength;
// }
// Input: s = "aabacbebebe", k = 3
// Output: 7   // "cbebebe"
// longestSubstringWithKUniqueCharacters(s,k)


// Use Prefix Sum when:
// Subarray Sum Equals K

// 👉 Classic foundation

// 2. Count number of subarrays with sum divisible by K

// 👉 Use:

// prefix % k
// 3. Longest subarray with sum = K

// 👉 Same map trick, but store first occurrence

// 4. Binary subarray sum (alternative approach)

// 👉 Can solve using prefix also

// 🟡 INTERMEDIATE
// 5. Continuous Subarray Sum (multiple of K)

// 👉 Same modulo idea

// 6. Count subarrays with equal 0s and 1s

// 👉 Convert:

// 0 → -1
// 7. Longest subarray with equal 0s and 1s


// function calculateSum(arr) {
//   // 1. Map each 2-element sub-array to its sum
//   let sums=[]
//   let currentSum=arr[0]+arr[1]
//  sums.push(currentSum);
  
//   // 2. Use Math.min with the spread operator (...) to find the smallest sum
//   return Math.min(...sums);
  
// }


// function makeArrayComplementary(nums,limit){
//     let subArray = [];
//     let minSum=0

// for(let i=0;i<=nums.length;i++){
// subArray.push(nums[i],nums[nums.length-i-1])
// minSum=calculateSum(subArray)
// }

// console.log(minSum)
// }
// let nums = [1,2,4,3]
// let  limit = 4

//   makeArrayComplementary(nums,limit)

// function minOperations(arr, x) {
//   const n = arr.length;
//   const totalSum = arr.reduce((acc, num) => acc + num, 0);
  
//   // Target sum for the middle subarray
//   const target = totalSum - x;
  
//   // Edge cases
//   if (target < 0) return -1;
//   if (target === 0) return n;
  
//   let left = 0;
//   let currentSum = 0;
//   let maxLen = -1;
  
//   // Sliding window (Two Pointers)
//   for (let right = 0; right < n; right++) {
//     currentSum += arr[right];
    
//     // Shrink the window from the left if the sum exceeds the target
//     while (currentSum > target && left <= right) {
//       currentSum -= arr[left];
//       left++;
//     }
    
//     // Check if we hit the exact target
//     if (currentSum === target) {
//       maxLen = Math.max(maxLen, right - left + 1);
//     }
//   }
  
//   // If maxLen is still -1, no valid subarray was found
//   return maxLen === -1 ? -1 : n - maxLen;
// }

// // Example usage based on your prompt:
// console.log(minOperations([1, 3, 5, 3], 7)); // Output: 3
// console.log(minOperations([5, 6, 7, 8, 9], 4)); // Output: -1
