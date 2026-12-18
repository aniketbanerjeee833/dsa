// This is the one intuition behind almost every prefix sum problem.

// Subarray Sum = Current Prefix − Previous Prefix

// Everything else is just changing what you're searching for.

// Subarray Product=Current Prefix Product/Previous Prefix Product
// Range Sum	Sum L..R	Current - Previous	Prefix array
// 560	Sum = k	Current - Previous = k	current-k
// 525	Equal 0 & 1	Current - Previous = 0	Same prefix
// 523	Sum divisible by k	(Current-Previous)%k=0	Same remainder
// 974	Count divisible by k	(Current-Previous)%k=0	Frequency of same remainder

//Given a binary array nums, return the maximum length of a contiguous subarray with an equal number of 0 and 1.
// function findMaxLength(nums) {
//     const map = new Map();

//     map.set(0, -1);

//     let sum = 0;
//     let maxLen = 0;

//     for (let i = 0; i < nums.length; i++) {

//         if (nums[i] === 0) {
//             sum += -1;
//         } else {
//             sum += 1;
//         }

//         if (map.has(sum)) {
//             maxLen = Math.max(
//                 maxLen,
//                 i - map.get(sum)
//             );
//         } else {
//             map.set(sum, i);
//         }
//     }

//     return maxLen;
// }

// var numSubarrayProductLessThanK = function(nums, k) {

//     if (k <= 1) return 0;

//     let left = 0;
//     let product = 1;
//     let count = 0;

//     for (let right = 0; right < nums.length; right++) {

//         product *= nums[right];

//         while (product >= k) {
//             product /= nums[left];
//             left++;
//         }

//         count += right - left + 1;
//     }

//     return count;
// };

// var subarraysDivByK = function(nums, k) {
//     let map = new Map();
//     map.set(0, 1);

//     let prefix = 0;
//     let count = 0;

//     for (let num of nums) {
//         prefix += num;

//         let rem = ((prefix % k) + k) % k; // handles negatives

//         if (map.has(rem)) {
//             count += map.get(rem);
//         }

//         map.set(rem, (map.get(rem) || 0) + 1);
//     }

//     return count;
// };

