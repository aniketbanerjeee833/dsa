var longestIncreasingPath = function(matrix) {
    // 1. Handle edge cases for empty matrix
    if (!matrix || matrix.length === 0 || matrix[0].length === 0) return 0;
    
    const ROWS = matrix.length;
    const COLS = matrix[0].length;
    
    // 2. Initialize dpization cache filled with 0
    const dp = Array.from({ length: ROWS }, () => new Array(COLS).fill(0));
    
    // 4 Cardinal directions: Up, Down, Left, Right
    const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    
    // 3. Define the Depth-First Search helper function
    const dfs = (r, c) => {
        // If already calculated, return the cached result immediately
        if (dp[r][c] !== 0) return dp[r][c];
        
        let maxPath = 1; // Base case: a single cell has a path length of 1
        
        // Explore all 4 neighbors
        for (const [dr, dc] of DIRS) {
            const newR = r + dr;
            const newC = c + dc;
            
            // Boundary Check & Strict Increasing Condition Check
            if (newR >= 0 && newR < ROWS && newC >= 0 && newC < COLS && matrix[newR][newC] > matrix[r][c]) {
                const pathLength = 1 + dfs(newR, newC);
                maxPath = Math.max(maxPath, pathLength);
            }
        }
        
        // Save the longest found path for this cell in cache
        dp[r][c] = maxPath;
        return maxPath;
    };
    
    let longestPathFound = 0;
    
    // 4. Kick off DFS from every single cell in the matrix
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            longestPathFound = Math.max(longestPathFound, dfs(r, c));
        }
    }
    
    return longestPathFound;
};