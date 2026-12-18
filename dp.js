// 1D DP
// function solveProblem(input) {

//     // 1. Create DP array with initial values
//     const dp = new Array(n).fill(-1);

//     // 2. Recursive function
//     function solve(index) {

//         // 3. Base case
//         if (index === 0) {
//             return input[0];
//         }

//         // 4. Check if already calculated
//         if (dp[index] !== -1) {
//             return dp[index];
//         }

//         // 5. Calculate answer using recurrence
//         const result = /* your recurrence */;

//         // 6. Store and return answer
//         return dp[index] = result;
//     }

//     // 7. Initial function call
//     return solve(n - 1);
//}

// var rob = function(nums) {
//     let n = nums.length;
//     if (n === 0) return 0;
    
//     // Initialize your dp table with -1 to track uncalculated states
//     let dp = Array.from({length: n}, () => Array(2).fill(-1));

//     function solve(i) {
//         // Base case: if index goes out of bounds, no loot can be collected
//         if (i < 0) return 0;

//         // Check if the result for this house is already cached
//         if (dp[i][0] !== -1) return dp[i][0];

//         // Option 1: Rob this house, meaning we must look at i - 2
//         let robDone = nums[i] + solve(i - 2);

//         // Option 2: Skip this house, meaning we look at i - 1
//         let notRobDone = solve(i - 1);

//         // Save the maximum value in your dp array and return it
//         return dp[i][0] = Math.max(robDone, notRobDone);
//     }

//     // Start solving from the last house (n - 1)
//     return solve(n - 1);
// };



// function canPartition(nums) {
//     let sum = nums.reduce((acc, curr) => acc + curr, 0);
    
//     // If the total sum is odd, it cannot be divided into two equal halves
//     if (sum % 2 !== 0) return false;
    
//     let target = sum / 2;
//     // Map to serve as our dpization table
//     let dp = new Map();
    
//     function backtrack(currentIndex, currentSum) {
//         // Base cases
//         if (currentSum === target) return true;
//         if (currentSum > target || currentIndex >= nums.length) return false;
        
//         // Create a unique key for the current state to avoid duplicate work
//         let dpKey = `${currentIndex}-${currentSum}`;
//         if (dp.has(dpKey)) return dp.get(dpKey);
        
//         // Choice 1: Include the current element in the subset
//         let include = backtrack(currentIndex + 1, currentSum + nums[currentIndex]);
        
//         // Choice 2: Exclude the current element from the subset
//         let exclude = backtrack(currentIndex + 1, currentSum);
        
//         // Store the result in dp
//         let result = include || exclude;
//         dp.set(dpKey, result);
        
//         return result;
//     }
    
//     return backtrack(0, 0);
// }


// var longestPalindromeSubseq = function(s) {

//     const n = s.length;

//     const dp = Array.from(
//         { length: n },
//         () => Array(n).fill(-1)
//     );

//     function dfs(left, right) {

//         if (left > right) return 0;

//         if (left === right) return 1;

//         if (dp[left][right] !== -1)
//             return dp[left][right];

//         if (s[left] === s[right]) {

//             dp[left][right] =
//                 2 + dfs(left + 1, right - 1);

//         } else {

//             dp[left][right] = Math.max(
//                 dfs(left + 1, right),
//                 dfs(left, right - 1)
//             );
//         }

//         return dp[left][right];
//     }

//     return dfs(0, n - 1);
// };

// function uniquePaths(m, n) {
    
//     const dp = Array.from({ length: m }, () => Array(n).fill(-1));

   
//     function helper(r, c) {
      
//         if (r < 0 || c < 0) return 0;
        
       
//         if (r === 0 && c === 0) return 1;

       
//         if (dp[r][c] !== -1) return dp[r][c];

       
//         dp[r][c] = helper(r - 1, c) + helper(r, c - 1);
//         return dp[r][c];
//     }

//     return helper(m - 1, n - 1);
// }

// function minPathSum(grid) {

//     let m = grid.length;
//     let n = grid[0].length;

//     let dp = Array.from(
//         { length: m },
//         () => Array(n).fill(-1)
//     );

//     function solve(i, j) {

//         if (i === 0 && j === 0)
//             return grid[0][0];

//         if (i < 0 || j < 0)
//             return Infinity;

//         if (dp[i][j] !== -1)
//             return dp[i][j];

//         let up =
//             solve(i - 1, j);

//         let left =
//             solve(i, j - 1);

//         return dp[i][j] =
//             grid[i][j] +
//             Math.min(up, left);
//     }

//     return solve(m - 1, n - 1);
// }
// function minDistance(word1, word2) {

//     const n = word1.length;
//     const m = word2.length;

//     const dp = Array.from(
//         { length: n },
//         () => Array(m).fill(-1)
//     );

//     function solve(i, j) {

//         if (i < 0) return j + 1;
//         if (j < 0) return i + 1;

//         if (dp[i][j] !== -1)
//             return dp[i][j];

//         if (word1[i] === word2[j]) {

//             return dp[i][j] =
//                 solve(i - 1, j - 1);
//         }

//         const insert =
//             solve(i, j - 1);

//         const del =
//             solve(i - 1, j);

//         const replace =
//             solve(i - 1, j - 1);

//         return dp[i][j] =
//             1 + Math.min(
//                 insert,
//                 del,
//                 replace
//             );
//     }

//     return solve(n - 1, m - 1);
// }

// var maxProfit = function(prices) {
//     const n = prices.length;
    
//     // 2D DP array initialized with -1
//     // dp[i][0] -> Max profit on day i if NOT holding a stock
//     // dp[i][1] -> Max profit on day i if HOLDING a stock
//     const dp = Array.from({ length: n }, () => Array(2).fill(-1));

//     function solve(i, holding) {
//         // Base case: past the last day, no more transactions possible
//         if (i === n) return 0;

//         // Return cached result if already evaluated
//         if (dp[i][holding] !== -1) return dp[i][holding];

//         let profit = 0;

//         if (holding === 0) {
//             // Choice 1: Skip buying today
//             // Choice 2: Buy the stock today (subtract current price)
//             profit = Math.max(
//                 solve(i + 1, 0), 
//                 -prices[i] + solve(i + 1, 1)
//             );
//         } else {
//             // Choice 1: Skip selling today
//             // Choice 2: Sell the stock today (add current price)
//             profit = Math.max(
//                 solve(i + 1, 1), 
//                 prices[i] + solve(i + 1, 0)
//             );
//         }

//         // Cache the calculated profit in our dp table
//         return dp[i][holding] = profit;
//     }

//     // Start on day 0, without holding any stock
//     return solve(0, 0);
// };




// function numDecodings(s) {
//     if (!s || s.length === 0) return 0;
    
//     // Cache to store results of subproblems: index -> number of ways
//     const dp = new Map();

//     function decode(index) {
//         // Base case: successfully decoded the entire string
//         if (index === s.length) return 1;

//         // Base case: leading zero cannot be decoded
//         if (s[index] === '0') return 0;

//         // Return cached result if already calculated
//         if (dp.has(index)) return dp.get(index);

//         // Scenario 1: Decode a single digit
//         let ways = decode(index + 1);

//         // Scenario 2: Decode two digits (must be between 10 and 26)
//         if (index + 1 < s.length) {
//             const twoDigits = parseInt(s.substring(index, index + 2));
//             if (twoDigits >= 10 && twoDigits <= 26) {
//                 ways += decode(index + 2);
//             }
//         }

//         // Save result in cache
//         dp.set(index, ways);
//         return ways;
//     }

//     return decode(0);
// }

