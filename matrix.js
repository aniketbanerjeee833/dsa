
// const directions = [
//     [1,0],
//     [-1,0],
//     [0,1],
//     [0,-1]
// ];

// function dfs(r,c){

//     if(
//         r<0 ||
//         c<0 ||
//         r===rows ||
//         c===cols
//     )
//         return;

//     if(visited[r][c])
//         return;

//     visited[r][c]=true;

//     for(const [dr,dc] of directions){

//         dfs(r+dr,c+dc);

//     }
// }
// Binary Tree / N-ary TreePlain DFSEvery node has exactly one parent. 
// No duplicate paths exist.Grid (Matrix Layout)DFS + dpization
//  (or DP)Multiple geometric paths merge into the same coordinates.Directed
//   / Undirected GraphDFS + visited SetGraph paths can have loops. 
//   You need to prevent infinite tracking.Combinations
//    / PermutationsBacktracking (DFS variant)
//    You are generating unique sequences, 
//    but you use a visited array to avoid picking the same element twice.

//    var minPathSum = function(grid) {
//     let m = grid.length;
//     let n = grid[0].length;
    
//     // Create a dpization grid filled with -1
//     let dp = Array.from({ length: m }, () => Array(n).fill(-1));

//     function dfs(r, c) {
//         // Base Case 1: Out of bounds (return Infinity so Math.min ignores this path)
//         if (r >= m || c >= n) return Infinity;
        
//         // Base Case 2: Reached the bottom-right destination
//         if (r === m - 1 && c === n - 1) return grid[r][c];
        
//         // Base Case 3: Return already calculated result
//         if (dp[r][c] !== -1) return dp[r][c];
        
//         // Calculate paths: Current cell value + minimum of moving down or right
//         let moveDown = dfs(r + 1, c);
//         let moveRight = dfs(r, c + 1);
        
//         // Cache and return the result
//         dp[r][c] = grid[r][c] + Math.min(moveDown, moveRight);
//         return dp[r][c];
//     }
   
//     // Start DFS from the top-left corner (0, 0)
//     return dfs(0, 0);
// };


// var longestIncreasingPath = function(matrix) {
//     // 1. Handle edge cases for empty matrix
//     if (!matrix || matrix.length === 0 || matrix[0].length === 0) return 0;
    
//     const ROWS = matrix.length;
//     const COLS = matrix[0].length;
    
//     // 2. Initialize dpization cache filled with 0
//     const dp = Array.from({ length: ROWS }, () => new Array(COLS).fill(0));
    
//     // 4 Cardinal directions: Up, Down, Left, Right
//     const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    
//     // 3. Define the Depth-First Search helper function
//     const dfs = (r, c) => {
//         // If already calculated, return the cached result immediately
//         if (dp[r][c] !== 0) return dp[r][c];
        
//         let maxPath = 1; // Base case: a single cell has a path length of 1
        
//         // Explore all 4 neighbors
//         for (const [dr, dc] of DIRS) {
//             const newR = r + dr;
//             const newC = c + dc;
            
//             // Boundary Check & Strict Increasing Condition Check
//             if (newR >= 0 && newR < ROWS && newC >= 0 && newC < COLS && matrix[newR][newC] > matrix[r][c]) {
//                 const pathLength = 1 + dfs(newR, newC);
//                 maxPath = Math.max(maxPath, pathLength);
//             }
//         }
        
//         // Save the longest found path for this cell in cache
//         dp[r][c] = maxPath;
//         return maxPath;
//     };
    
//     let longestPathFound = 0;
    
//     // 4. Kick off DFS from every single cell in the matrix
//     for (let r = 0; r < ROWS; r++) {
//         for (let c = 0; c < COLS; c++) {
//             longestPathFound = Math.max(longestPathFound, dfs(r, c));
//         }
//     }
    
//     return longestPathFound;
// };
// function spiralOrder(matrix) {
//     const result = [];
//     if (!matrix || matrix.length === 0) return result;

//     // Initialize the four boundaries
//     let top = 0;
//     let bottom = matrix.length - 1;
//     let left = 0;
//     let right = matrix[0].length - 1;

//     while (top <= bottom && left <= right) {
//         // 1. Move right across the top row
//         for (let i = left; i <= right; i++) {
//             result.push(matrix[top][i]);
//         }
//         top++; // Move the top boundary down

//         // 2. Move down the right column
//         for (let i = top; i <= bottom; i++) {
//             result.push(matrix[i][right]);
//         }
//         right--; // Move the right boundary left

//         // 3. Move left across the bottom row (if rows remain)
//         if (top <= bottom) {
//             for (let i = right; i >= left; i--) {
//                 result.push(matrix[bottom][i]);
//             }
//             bottom--; // Move the bottom boundary up
//         }

//         // 4. Move up the left column (if columns remain)
//         if (left <= right) {
//             for (let i = bottom; i >= top; i--) {
//                 result.push(matrix[i][left]);
//             }
//             left++; // Move the left boundary right
//         }
//     }

//     return result;
// }






// function setZeroes(matrix) {
//     const rows = matrix.length;
//     const cols = matrix[0].length;
//     let firstColHasZero = false;
//     let firstRowHasZero = false;

//     // 1. Check if the first column has any zeros
//     for (let r = 0; r < rows; r++) {
//         if (matrix[r][0] === 0) {
//             firstColHasZero = true;
//             break;
//         }
//     }

//     // 2. Check if the first row has any zeros
//     for (let c = 0; c < cols; c++) {
//         if (matrix[0][c] === 0) {
//             firstRowHasZero = true;
//             break;
//         }
//     }

//     // 3. Use the first row and col as markers for the rest of the matrix
//     for (let r = 1; r < rows; r++) {
//         for (let c = 1; c < cols; c++) {
//             if (matrix[r][c] === 0) {
//                 matrix[r][0] = 0; // Mark this row
//                 matrix[0][c] = 0; // Mark this column
//             }
//         }
//     }

//     // 4. Update the matrix cells based on the markers
//     for (let r = 1; r < rows; r++) {
//         for (let c = 1; c < cols; c++) {
//             if (matrix[r][0] === 0 || matrix[0][c] === 0) {
//                 matrix[r][c] = 0;
//             }
//         }
//     }

//     // 5. Finally, update the first row if it originally had a zero
//     if (firstRowHasZero) {
//         for (let c = 0; c < cols; c++) {
//             matrix[0][c] = 0;
//         }
//     }

//     // 6. Finally, update the first column if it originally had a zero
//     if (firstColHasZero) {
//         for (let r = 0; r < rows; r++) {
//             matrix[r][0] = 0;
//         }
//     }
// }
// var exist = function(board, word) {
//     if (!board || board.length === 0 || board[0].length === 0) return false;
    
//     const ROWS = board.length;
//     const COLS = board[0].length;
    
//     const dfs = (r, c, index) => {
//         // Base Case: If we matched all characters in the word
//         if (index === word.length) return true;
        
//         // Boundary Check & Character Match Check
//         if (r < 0 || r >= ROWS || c < 0 || c >= COLS || board[r][c] !== word[index]) {
//             return false;
//         }
        
//         // Step 1: Mark the current cell as visited to avoid reuse
//         const temp = board[r][c];
//         board[r][c] = '#'; 
        
//         // Step 2: Explore all 4 cardinal directions for the next character
//         const found = dfs(r - 1, c, index + 1) || // Up
//                       dfs(r + 1, c, index + 1) || // Down
//                       dfs(r, c - 1, index + 1) || // Left
//                       dfs(r, c + 1, index + 1);   // Right
                      
//         // Step 3: Backtrack - restore the cell's original character
//         board[r][c] = temp;
        
//         return found;
//     };
    
//     // Kick off DFS from every single cell in the grid
//     for (let r = 0; r < ROWS; r++) {
//         for (let c = 0; c < COLS; c++) {
//             // Only start DFS if the first letter matches to save time
//             if (board[r][c] === word[0] && dfs(r, c, 0)) {
//                 return true;
//             }
//         }
//     }
    
//     return false;
// };