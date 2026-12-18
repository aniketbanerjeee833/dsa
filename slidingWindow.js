// function slidingWindow(arr) {

//     let left = 0;
//     let answer = 0;

//     for (let right = 0; right < arr.length; right++) {

//         // 1. Include current element in window

//         // 2. Shrink window while invalid
//         while (/* invalid condition */) {

//             // Remove left element

//             left++;
//         }

//         // 3. Update answer
//         answer = Math.max(
//             answer,
//             right - left + 1
//         );
//     }

//     return answer;
// }

// var lengthOfLongestSubstring = function(s) {

//     let map = new Map();

//     let left = 0;
//     let maxLength = 0;

//     for (let right = 0; right < s.length; right++) {

//         let ch = s[right];

//         map.set(ch, (map.get(ch) || 0) + 1);

//         // Remove duplicates
//         while (map.get(ch) > 1) {

//             let leftChar = s[left];

//             map.set(leftChar, map.get(leftChar) - 1);

//             if (map.get(leftChar) === 0) {
//                 map.delete(leftChar);
//             }

//             left++;
//         }

//         // Update maximum length
//         maxLength = Math.max(maxLength, right - left + 1);
//     }

//     return maxLength;
// };

// console.log(lengthOfLongestSubstring("abcabcbb")); // 3

//FORMULA replacements = windowSize - maxFrequency;
// var characterReplacement = function(s, k) {

//     let map = new Map();

//     let left = 0;
//     let maxFreq = 0;
//     let maxLength = 0;

//     for (let right = 0; right < s.length; right++) {

//         // Add current character
//         let ch = s[right];

//         map.set(ch, (map.get(ch) || 0) + 1);

//         // Track highest frequency
//         maxFreq = Math.max(maxFreq, map.get(ch));

//         // Shrink if replacements exceed k
//         while ((right - left + 1) - maxFreq > k) {

//             let leftChar = s[left];

//             map.set(leftChar, map.get(leftChar) - 1);

//             left++;
//         }

//         // Update answer
//         maxLength = Math.max(
//             maxLength,
//             right - left + 1
//         );
//     }

//     return maxLength;
// };

// console.log(characterReplacement("AABABBA", 1)); // 4




// var checkInclusion = function(s1, s2) {

//     if (s1.length > s2.length) return false;

//     let map = new Map();

//     // 1. Store frequency of s1
//     for (let ch of s1) {
//         map.set(ch, (map.get(ch) || 0) + 1);
//     }

//     let left = 0;
//     let k = s1.length;

//     for (let right = 0; right < s2.length; right++) {

//         // 2. Character enters window
//         let ch = s2[right];

//         if (map.has(ch)) {
//             map.set(ch, map.get(ch) - 1);
//         }

//         // 3. Maintain fixed window size
//         if (right - left + 1 > k) {

//             let leftChar = s2[left];

//             // Character leaves window
//             if (map.has(leftChar)) {
//                 map.set(leftChar, map.get(leftChar) + 1);
//             }

//             left++;
//         }

//         // 4. Check if all frequencies are zero
//         if (right - left + 1 === k) {

//             let valid = true;

//             for (let value of map.values()) {
//                 if (value !== 0) {
//                     valid = false;
//                     break;
//                 }
//             }

//             if (valid) return true;  
//         }
//     }

//     return false;
// };
// Here is the important part:

// We are removing an a from our window.

// So we must increase its frequency:
// console.log(checkInclusion("ab", "aab"));  // true


// ANAGRAMS SIMILAR ONLY  if (valid) {
//                 result.push(left);
//             }

// var numSubarrayProductLessThanK = function(nums, k) {
//     if (k <= 1) return 0;

//     let left = 0;
//     let product = 1;
//     let count = 0;

//     for (let right = 0; right < nums.length; right++) {

//         // Expand window
//         product *= nums[right];

//         // Shrink window
//         while (product >= k) {
//             product /= nums[left];
//             left++;
//         }

//         // Count valid subarrays ending at right
//         count += right - left + 1;
//     }

//     return count;
// };

// 1. prefixSum % k gives the remainder.
// 2. Same remainder means the difference between prefix sums is divisible by k.
// 3. Store the first occurrence of each remainder to get the longest possible subarray.
// var checkSubarraySum = function(nums, k) {
//     let map = new Map();

//     // Remainder 0 exists before the array starts
//     map.set(0, -1);

//     let prefixSum = 0;

//     for (let i = 0; i < nums.length; i++) {

//         prefixSum += nums[i];

//         let remainder = prefixSum % k;

//         if (map.has(remainder)) {

//             let previousIndex = map.get(remainder);

//             // Subarray length must be at least 2
//             if (i - previousIndex >= 2) {
//                 return true;
//             }

//         } else {
//             map.set(remainder, i);
//         }
//     }

//     return false;
// };