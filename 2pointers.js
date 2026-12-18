// How to Recognize Two Pointers
// Opposite Ends l=0 r=length-1

// Look for:

// Sorted array
// Pair sum
// Pair difference
// Palindrome

// Example problems:

// Two Sum II
// Container With Most Water

// var maxArea = function(height) {
//     let left=0;
//     let right=height.length-1;
//     let maxArea=0;
//     while(left<right){
//         let area=(right-left)*Math.min(height[left],height[right]);
//         maxArea=Math.max(maxArea,area);
//         if(height[left]<height[right]){
//             left++;
//         }else{
//             right--;
//         }
//     }
//     return maxArea;

// };

// Valid Palindrome

// function findPairs(nums, k) {
//     if (k < 0) return 0;

//     const map = new Map();

//     for (const num of nums) {
//         map.set(num, (map.get(num) || 0) + 1);
//     }

//     let count = 0;

//     for (const [num, freq] of map) {

//         if (k === 0) {
//             if (freq > 1) count++;
//         } else {
//             if (map.has(num + k)) count++;
//         }
//     }

//     return count;
// }

// function threeSum(nums) {
//     const result = [];
    
//     // 1. Sort the array in ascending order numerically
//     nums.sort((a, b) => a - b);
    
//     for (let i = 0; i < nums.length - 2; i++) {
//         // Optimization: If the current number is greater than 0, 
//         // the remaining numbers will also be positive, making a 0 sum impossible.
//         if (nums[i] > 0) break;
        
//         // Skip duplicate values for the first element to avoid duplicate triplets
//         if (i > 0 && nums[i] === nums[i - 1]) continue;
        
//         let left = i + 1;
//         let right = nums.length - 1;
        
//         while (left < right) {
//             const sum = nums[i] + nums[left] + nums[right];
            
//             if (sum === 0) {
//                 result.push([nums[i], nums[left], nums[right]]);
                
//                 // Skip duplicate values for the second element
//                 while (left < right && nums[left] === nums[left + 1]) left++;
//                 // Skip duplicate values for the third element
//                 while (left < right && nums[right] === nums[right - 1]) right--;
                
//                 // Move both pointers inward after finding a valid triplet
//                 left++;
//                 right--;
//             } else if (sum < 0) {
//                 // Sum is too small, move left pointer to increase the value
//                 left++;
//             } else {
//                 // Sum is too large, move right pointer to decrease the value
//                 right--;
//             }
//         }
//     }
    
//     return result;
// }

// // Example usage:
// console.log(threeSum([-1, 0, 1, 2, -1, -4])); 

// function twoSum(numbers, target) {
//     let left = 0;
//     let right = numbers.length - 1;

//     while (left < right) {
//         const currentSum = numbers[left] + numbers[right];

//         if (currentSum === target) {
//             // Return 1-indexed results
//             return [left + 1, right + 1]; 
//         } else if (currentSum < target) {
//             // Move left pointer right to increase the sum
//             left++; 
//         } else {
//             // Move right pointer left to decrease the sum
//             right--; 
//         }
//     }
    
//     return [];
// }
