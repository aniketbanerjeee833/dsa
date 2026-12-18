// Rule to remember
// Data Type	Mutable?	Need Backtrack (pop)?
// Array	✅ Yes	✅ Yes
// String	❌ No	❌ No
// Number	❌ No	❌ No
// Boolean	❌ No	❌ No
// Problem	dfs returns	Combine results
// Target Sum	Number of ways	left + right
// Word Search	Boolean	`left
// Path Sum	Boolean	`left
// Subsets	Nothing	result.push(...)
// Combination Sum	Nothing	result.push(...)
// Permutations	Nothing	result.push(...)
// N-Queens (all boards)	Nothing	result.push(board)
// N-Queens II (count)	Number	left + right
// Maximum Gold	Maximum gold	Math.max(left, right)


// A useful mental trick

// Before writing recursion, ask yourself:

// How many choices do I have right now?

// Exactly 2 → usually no loop.
// Include / Exclude
// / -
// Left / Right
// Unknown or many → loop.
// Any remaining element (Subsets, Combination Sum)
// Any unused element (Permutations)
// Any valid move from this state (many backtracking problems)

// This single question—"Are my choices fixed or variable?"—is often enough to tell 
// you whether your backtracking needs a for loop.



// var subsets = function(nums)  {
//     const result = [];
    
   
    
//     function backtrack(start, currentSubset) {
//         // Push a shallow copy of the current subset to results
//         result.push([...currentSubset]);
        
//         for (let i = start; i < nums.length; i++) {
   
            
//             // Choose
//             currentSubset.push(nums[i]);
            
//             // Explore (move to next index)
//             backtrack(i + 1, currentSubset);
            
//             // Un-choose (backtrack)
//             currentSubset.pop();
//         }
//     }
    
//     backtrack(0, []);
//     return result;
// };

// var combinationSum3 = function(k, n) {
//     const result = [];

//     function backtrack(start, kRemaining, target, path) {

//         // Found a valid combination
//         if (kRemaining === 0 && target === 0) {
//             result.push([...path]);
//             return;
//         }

//         // Invalid state
//         if (kRemaining === 0 || target < 0) {
//             return;
//         }

//         // Try every remaining number
//         for (let i = start; i <= 9; i++) {
//             path.push(i);

//             backtrack(i + 1, kRemaining - 1, target - i, path);

//             path.pop();
//         }
//     }

//     backtrack(1, k, n, []);

//     return result;
// };

// var findTargetSumWays = function(nums, target) {

//     function dfs(index, sum) {

//         if (index === nums.length) {
//             return sum === target ? 1 : 0;
//         }

//         let add = dfs(index + 1, sum + nums[index]);

//         let subtract = dfs(index + 1, sum - nums[index]);

//         return add + subtract;
//     }

//     return dfs(0, 0);
// };