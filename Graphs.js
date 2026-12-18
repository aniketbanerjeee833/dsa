// Problem asks	First idea
// Shortest path	✅ BFS
// Reachability / connected components	✅ DFS
// Count islands / flood fill	✅ DFS
// Longest / Maximum	✅ DFS
// Best answer from each state	✅ DFS + Memo
// Same state reached repeatedly	✅ Add Memo

// var shortestPathInMatrix = function(grid) {
//     // 1. Handle edge cases (empty grid)
//     if (!grid || grid.length === 0 || grid[0].length === 0) return -1;
    
//     const ROWS = grid.length;
//     const COLS = grid[0].length;
    
//     // 2. Define the 4 cardinal directions (Up, Down, Left, Right)
//     // Change or add to this if 8-way diagonal movement is allowed
//     const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
    
//     // 3. Initialize the Queue and Visited Set/Matrix
//     // Format in queue: [row, col, current_steps]
//     const queue = [[0, 0, 0]]; 
    
//     const visited = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
//     visited[0][0] = true; // Mark starting point as visited
    
//     // 4. Begin BFS Loop
//     while (queue.length > 0) {
//         const [r, c, steps] = queue.shift();
        
//         // Target Condition: Check if we reached the destination (e.g., bottom-right)
//         if (r === ROWS - 1 && c === COLS - 1) {
//             return steps;
//         }
        
//         // 5. Explore all 4 neighbors
//         for (const [dr, dc] of DIRS) {
//             const newR = r + dr;
//             const newC = c + dc;
            
//             // Boundary & Validity Check
//             if (
//                 newR >= 0 && newR < ROWS && 
//                 newC >= 0 && newC < COLS && 
//                 !visited[newR][newC] &&
//                 grid[newR][newC] === 0 // Assuming '0' means an open path/walkable cell
//             ) {
//                 visited[newR][newC] = true; // Mark visited IMMEDIATELY when adding to queue
//                 queue.push([newR, newC, steps + 1]);
//             }
//         }
//     }
    
//     // If the queue becomes empty and target wasn't reached, no path exists
//     return -1;
// };

// var countComponents = function(n, edges) {
//     // 1. Build the adjacency list
//     const adjList = Array.from({ length: n }, () => []);
//     for (const [u, v] of edges) {
//         adjList[u].push(v);
//         adjList[v].push(u);
//     }
    
//     const visited = new Set();
//     let count = 0;
    
//     // 2. Helper function for DFS traversal
//     const dfs = (node) => {
//         for (const neighbor of adjList[node]) {
//             if (!visited.has(neighbor)) {
//                 visited.add(neighbor);
//                 dfs(neighbor);
//             }
//         }
//     };
    
//     // 3. Iterate through all nodes
//     for (let i = 0; i < n; i++) {
//         if (!visited.has(i)) {
//             count++; // Found a new connected component
//             visited.add(i);
//             dfs(i); // Mark all reachable nodes
//         }
//     }
    
//     return count;
// };

// var canVisitAllRooms = function(rooms) {
//     const visited = new Set();

//     function dfs(room) {
//         visited.add(room);

//         for (const key of rooms[room]) {
//             if (!visited.has(key)) {
//                 dfs(key);
//             }
//         }
//     }

//     dfs(0);

//     return visited.size === rooms.length;
// };
// function depthFirstSearch(start) {
//     const visited = new Array(n).fill(false);
//     visited[start] = true;

//     for (let nei of adj[start]) {
//         if (!visited[nei]) {
//             dfs(nei);
//         }
//     }
//     for(let i = 0; i < n; i++){
//         if(!visited[i]){
//             dfs(i);
//         }
//     }
// }

// function dfs(node) {
//     visited[node] = true;
//     for (let nei of adj[node]) {
//         if (!visited[nei]) {
//             dfs(nei);
//         }
//     }
// }

// function breadthFirstSearch(start) {
//     const visited = new Array(n).fill(false);
//     const queue = [start];
//     visited[start] = true;

// while (queue.length) {
//     const node = queue.shift();

//     for (let nei of adj[node]) {
//         if (!visited[nei]) {
//             visited[nei] = true;
//             queue.push(nei);
//         }
//     }
// }
// }
//AS all paths
// all combinations
// all possible routes
// unique nodes    we use DFS + backtracking


// var eventualSafeNodes = function(graph) {
//     const n = graph.length;
//     const state = new Array(n).fill(0); // 0 = unvisited, 1 = visiting, 2 = safe
//     const result = [];

//     // Helper function to detect cycles
//     function hasCycle(node) {
//         // If already visiting this node, a cycle is detected
//         if (state[node] === 1) return true;
//         // If already confirmed safe, no need to process again
//         if (state[node] === 2) return false;

//         // Mark the node as currently visiting
//         state[node] = 1;

//         // Recursively check all neighbors
//         for (const neighbor of graph[node]) {
//             if (hasCycle(neighbor)) {
//                 return true; // Cycle found through a neighbor
//             }
//         }

//         // Mark the node as safe after all paths clear successfully
//         state[node] = 2;
//         return false;
//     }

//     // Check every node in the graph
//     for (let i = 0; i < n; i++) {
//         if (!hasCycle(i)) {
//             result.push(i);
//         }
//     }

//     return result;
// }
//for acyclic graph we keep visited
// function printAllPaths(n, edges, s, d) {

//     let adj = Array.from({ length: n }, () => []);

//     for (let [u, v] of edges) {
//         adj[u].push(v);
//     }

//     let result = [];
//     let path = [];
//     let visited = Array(n).fill(false);

//     function dfs(node) {

//         visited[node] = true;
//         path.push(node);

//         if (node === d) {
//             result.push([...path]);
//         } else {

//             for (let nei of adj[node]) {

//                 if (!visited[nei]) {
//                     dfs(nei);
//                 }
//             }
//         }

//         path.pop();
//         visited[node] = false;
//     }

//     dfs(s);

//     return result;
// }
// function hasCycleUndirected(numNodes, adjList) {
//     const visited = new Array(numNodes).fill(false);

//     function dfs(node, parent) {
//         visited[node] = true;

//         for (const neighbor of adjList[node]) {
//             // If neighbor is not visited, recursively explore it
//             if (!visited[neighbor]) {
//                 if (dfs(neighbor, node)) return true;
//             } 
//             // If neighbor is visited and isn't the parent, a loop is found
//             else if (neighbor !== parent) {
//                 return true; 
//             }
//         }
//         return false;
//     }

//     // Outer loop handles disconnected graph components
//     for (let i = 0; i < numNodes; i++) {
//         if (!visited[i]) {
//             if (dfs(i, -1)) return true; // -1 represents no parent for the root
//         }
//     }
//     return false;
// }

// // --- Example Usage ---
// // Graph with a cycle: 0 - 1 - 2 - 0
// const adjListUndirected = {
//     0: [1, 2],
//     1: [0, 2],
//     2: [1, 0]
// };
// console.log(hasCycleUndirected(3, adjListUndirected)); // Output: true

// function shortestPath(V, adj, src) {

//   let dist = Array(V).fill(Infinity);

//   dist[src] = 0;

//   let queue = [];

//   queue.push(src);

//   while (queue.length) {

//     let node = queue.shift();

//     for (let nei of adj[node]) {

//       if (dist[node] + 1 < dist[nei]) {

//         dist[nei] = dist[node] + 1;

//         queue.push(nei);
//       }
//     }
//   }

//   return dist;
// }
// var solve = function(board) {
//     if (!board || board.length === 0) return;

//     const numRows = board.length;
//     const numCols = board[0].length;

//     // Helper function for deep exploration
//     const dfs = (r, c) => {
//         // Base case: check boundary and if the cell is 'O'
//         if (r < 0 || r >= numRows || c < 0 || c >= numCols || board[r][c] !== 'O') {
//             return;
//         }

//         board[r][c] = 'E'; // Mark as Safe/Visited

//         // Recursively visit all 4 neighbors
//         dfs(r - 1, c); // Up
//         dfs(r + 1, c); // Down
//         dfs(r, c - 1); // Left
//         dfs(r, c + 1); // Right
//     };

//     // 1. Trigger DFS from all 'O' cells located on the borders
//     for (let r = 0; r < numRows; r++) {
//         for (let c = 0; c < numCols; c++) {
//             const isBorder = r === 0 || r === numRows - 1 || c === 0 || c === numCols - 1;
//             if (isBorder && board[r][c] === 'O') {
//                 dfs(r, c);
//             }
//         }
//     }

//     // 2. Flip captured 'O's to 'X' and restore 'E's back to 'O'
//     for (let r = 0; r < numRows; r++) {
//         for (let c = 0; c < numCols; c++) {
//             if (board[r][c] === 'O') board[r][c] = 'X';
//             else if (board[r][c] === 'E') board[r][c] = 'O';
//         }
//     }
// };
// Grid DFS

// A grid is just a graph.

// A B C
// D E F
// G H I

// Every cell is a node.

// The question is:

// Which cell should I start from?

// Sometimes you know.

// Sometimes you don't.
// var exist = function(board, word) {
//     if (!board || board.length === 0) return false;
    
//     const numRows = board.length;
//     const numCols = board[0].length;

//     const dfs = (r, c, index) => {
//         // Base case: we've successfully found all characters
//         if (index === word.length) return true;
        
//         // Check boundaries and if the current character matches the word's current character
//         if (r < 0 || r >= numRows || c < 0 || c >= numCols || board[r][c] !== word[index]) {
//             return false;
//         }

//         // Mark the cell as visited by temporarily changing its value
//         const temp = board[r][c];
//         board[r][c] = '*'; 

//         // Recursively visit all 4 neighbors
//         const found = dfs(r - 1, c, index + 1) || // Up
//                         dfs(r + 1, c, index + 1) || // Down
//                         dfs(r, c - 1, index + 1) || // Left
//                         dfs(r, c + 1, index + 1);   // Right

//         // Backtrack: restore the cell's original value
//         board[r][c] = temp; 

//         return found;
//     };

//     // Loop through every cell in the board to find the starting letter
//     for (let r = 0; r < numRows; r++) {
//         for (let c = 0; c < numCols; c++) {
//             if (board[r][c] === word[0] && dfs(r, c, 0)) {
//                 return true;
//             }
//         }
//     }

//     return false;
// };

// function floodFill(image, sr, sc, color) {
//     // Save the color of the starting pixel
//     const startColor = image[sr][sc];
    
//     // If the starting pixel already has the target color, do nothing
//     if (startColor === color) {
//         return image;
//     }
    
//     // Define the recursive DFS helper function
//     function dfs(r, c) {
//         // Stop if out of bounds, or if the pixel is not the starting color
//         if (r < 0 || r >= image.length || c < 0 || c >= image[0].length || image[r][c] !== startColor) {
//             return;
//         }
        
//         // Change the color of the current pixel
//         image[r][c] = color;
        
//         // Check all 4 neighboring directions (up, down, left, right)
//         dfs(r - 1, c); // up
//         dfs(r + 1, c); // down
//         dfs(r, c - 1); // left
//         dfs(r, c + 1); // right
//     }
    
//     // Start filling from the initial coordinates
//     dfs(sr, sc);
    
//     return image;
// }

// function shortestDistanceBinaryMaze(grid, src, dest) {
//     let rows = grid.length;
//     let cols = grid[0].length;

//     // if source or destination blocked
//     if (grid[src[0]][src[1]] === 0 || grid[dest[0]][dest[1]] === 0) {
//         return -1;
//     }

//     const directions = [
//         [1, 0],
//         [-1, 0],
//         [0, 1],
//         [0, -1]
//     ];

//     let queue = [[src[0], src[1], 0]];

//     let visited = Array.from({ length: rows }, () =>
//         Array(cols).fill(false)
//     );

//     visited[src[0]][src[1]] = true;

//     while (queue.length) {

//         let [r, c, distance] = queue.shift();

//         // reached destination
//         if (r === dest[0] && c === dest[1]) {
//             return distance;
//         }

//         for (let [dr, dc] of directions) {

//             let nr = r + dr;
//             let nc = c + dc;

//             if (
//                 nr >= 0 &&
//                 nr < rows &&
//                 nc >= 0 &&
//                 nc < cols &&
//                 grid[nr][nc] === 1 &&
//                 !visited[nr][nc]
//             ) {
//                 visited[nr][nc] = true;
//                 queue.push([nr, nc, distance + 1]);
//             }
//         }
//     }

//     return -1;
// }

// let maze = [
//   [1, 1, 0, 1],
//   [1, 1, 1, 1],
//   [1, 1, 1, 0],
//   [1, 0, 0, 1]
// ];

// let source = [0, 0];
// let destination = [2, 2];

// console.log(shortestDistanceBinaryMaze(maze, source, destination));
// function shortestBridge(grid) {

//     let n = grid.length;
//     let m = grid[0].length;

//     let queue = [];
//     let visited = new Set();

//     const dirs = [
//         [1,0],
//         [-1,0],
//         [0,1],
//         [0,-1]
//     ];

//     function dfs(r,c){

//         if(
//             r<0 || c<0 ||
//             r>=n || c>=m ||
//             grid[r][c]===0 ||
//             visited.has(`${r},${c}`)
//         ) return;

//         visited.add(`${r},${c}`);

//         queue.push([r,c]);

//         for(let [dr,dc] of dirs){
//             dfs(r+dr,c+dc);
//         }
//     }

//     let found = false;

//     for(let i=0;i<n && !found;i++){
//         for(let j=0;j<m && !found;j++){

//             if(grid[i][j]===1){

//                 dfs(i,j);

//                 found = true;
//             }
//         }
//     }

//     let bridge = 0;

//     while(queue.length){

//         let size = queue.length;

//         for(let i=0;i<size;i++){

//             let [r,c] = queue.shift();

//             for(let [dr,dc] of dirs){

//                 let nr = r + dr;
//                 let nc = c + dc;

//                 let key = `${nr},${nc}`;

//                 if(
//                     nr<0 || nc<0 ||
//                     nr>=n || nc>=m ||
//                     visited.has(key)
//                 ) continue;

//                 if(grid[nr][nc]===1){
//                     return bridge;
//                 }

//                 visited.add(key);
//                 queue.push([nr,nc]);
//             }
//         }

//         bridge++;
//     }
// }

// function dijkstra(adj, src) {

//     let V = adj.length;

//     // Min-heap (priority queue) storing pairs of (distance, node)
//     let pq = new MinHeap();

//     let dist = Array(V).fill(Number.MAX_SAFE_INTEGER);

//     // Distance from source to itself is 0
//     dist[src] = 0;
//     pq.push([0, src]);

//     // Process the queue until all reachable vertices are finalized
//     while (!pq.isEmpty()) {
//         let [d, u] = pq.pop();

//         // If this distance not the latest shortest one, skip it
//         if (d > dist[u]) continue;

//         // Explore all neighbors of the current vertex
//         for (let [v, w] of adj[u]) {

//             // If we found a shorter path to v through u, update it
//             if (dist[u] + w < dist[v]) {
//                 dist[v] = dist[u] + w;
//                 pq.push([dist[v], v]);
//             }
//         }
//     }

//     // Return the final shortest distances from the source
//     return dist;
// }

// // Driver Code
// let src = 0;

// let adj = [
//     [[1,4], [2,8]],
//     [[0,4], [4,6], [2,3]],
//     [[0,8], [3,2], [1,3]],
//     [[2,2], [4,10]],
//     [[1,6], [3,10]]
// ];

// let result = dijkstra(adj, src);
// console.log(result.join(" "));
// const directions = [
//   [-1, 0],  // Up
//   [1, 0],   // Down
//   [0, -1],  // Left
//   [0, 1]    // Right
// ];

// function checkAllNeighbors(matrix, r, c) {
//   console.log(`Neighbors of matrix[${r}][${c}] (${matrix[r][c]}):`);

//   for (const [dr, dc] of directions) {
//     const newRow = r + dr;
//     const newCol = c + dc;

//     // Validate boundaries
//     if (newRow >= 0 && newRow < matrix.length && newCol >= 0 && newCol < matrix[0].length) {
//       console.log(`-> Found neighbor: ${matrix[newRow][newCol]}`);
//     }
//   }
// }


// function minimumPathEffort(heights) {

//     let rows = heights.length;
//     let cols = heights[0].length;

//     const directions = [
//         [1, 0],
//         [-1, 0],
//         [0, 1],
//         [0, -1]
//     ];

//     // distance matrix
//     let dist = Array.from({ length: rows }, () =>
//         Array(cols).fill(Infinity)
//     );

//     dist[0][0] = 0;

//     // [effort, row, col]
//     let pq = [[0, 0, 0]];

//     while (pq.length) {

//         // sort to simulate min heap
//         pq.sort((a, b) => a[0] - b[0]);

//         let [effort, r, c] = pq.shift();

//         // reached destination
//         if (r === rows - 1 && c === cols - 1) {
//             return effort;
//         }

//         for (let [dr, dc] of directions) {

//             let nr = r + dr;
//             let nc = c + dc;

//             if (
//                 nr >= 0 &&
//                 nr < rows &&
//                 nc >= 0 &&
//                 nc < cols
//             ) {

//                 // edge weight
//                 let diff = Math.abs(
//                     heights[r][c] - heights[nr][nc]
//                 );

//                 // maximum effort till now
//                 let newEffort = Math.max(effort, diff);

//                 // relaxation
//                 if (newEffort < dist[nr][nc]) {

//                     dist[nr][nc] = newEffort;

//                     pq.push([newEffort, nr, nc]);
//                 }
//             }
//         }
//     }

//     return 0;
// }

// let heights = [[1,2,2],[3,8,2],[5,3,5]];

// console.log(minimumPathEffort(heights));

//normal bfs has vidited here distance

// function findCheapestPrice(n, flights, src, dst, k) {

//     let graph = Array.from({ length: n }, () => []);

//     for (let [u, v, price] of flights) {
//         graph[u].push([v, price]);
//     }

//     // [cost, node, stops]
//     let pq = [[0, src, 0]];

//     // stores minimum stops seen
//     let stopsArr = Array(n).fill(Infinity);

//     while (pq.length) {

//         // simulate min heap
//         pq.sort((a, b) => a[0] - b[0]);

//         let [cost, node, stops] = pq.shift();

//         // destination reached
//         if (node === dst) {
//             return cost;
//         }

//         // exceeded stop limit
//         if (stops > k) continue;

//         // already visited with fewer stops
//         if (stops > stopsArr[node]) continue;

//         stopsArr[node] = stops;

//         for (let [nei, price] of graph[node]) {

//             pq.push([
//                 cost + price,
//                 nei,
//                 stops + 1
//             ]);
//         }
//     }

//     return -1;
// }

// function numberOfWaysToArriveAtDestination(roads, n) {

//     const MOD = 1e9 + 7;

//     // Build Graph
//     let graph = Array.from({ length: n }, () => []);

//     for (let [from, to, weight] of roads) {

//         graph[from].push([to, weight]);
//         graph[to].push([from, weight]);
//     }

//     // shortest distance to each node
//     let dist = Array(n).fill(Infinity);

//     // number of shortest paths
//     let ways = Array(n).fill(0);

//     dist[0] = 0;
//     ways[0] = 1;

//     // [distance, currentNode]
//     let pq = [[0, 0]];

//     while (pq.length) {

//         pq.sort((a, b) => a[0] - b[0]);

//         let [currentDistance, currentNode] = pq.shift();

//         for (let [neighbor, weight] of graph[currentNode]) {

//             let newDistance =currentDistance + weight;

//             // Found shorter path
//             if (newDistance < dist[neighbor]) {

//                 dist[neighbor] = newDistance;

//                 ways[neighbor] =ways[currentNode];

//                 pq.push([newDistance,neighbor])}

//             // Found another shortest path
//             else if (
//                 newDistance === dist[neighbor]
//             ) {

//                 ways[neighbor] =
//                     (ways[neighbor] +
//                         ways[currentNode]) % MOD;
//             }
//         }
//     }

//     return ways[n - 1];
// }

// var isBipartite = function(graph) {
//     const n = graph.length;
//     // 0: Uncolored, 1: Red, -1: Blue
//     const colors = new Array(n).fill(0); 

//     // The graph might be disconnected, so we check every node
//     for (let i = 0; i < n; i++) {
//         // If the node is already colored, skip it
//         if (colors[i] !== 0) continue;

//         // Start BFS traversal for the uncolored component
//         const queue = [i];
//         colors[i] = 1; // Assign initial color

//         while (queue.length > 0) {
//             const curr = queue.shift();

//             for (const neighbor of graph[curr]) {
//                 // If neighbor has the same color, the graph is not bipartite
//                 if (colors[neighbor] === colors[curr]) {
//                     return false;
//                 }
                
//                 // If neighbor is uncolored, color it with the opposite color
//                 if (colors[neighbor] === 0) {
//                     colors[neighbor] = -colors[curr];
//                     queue.push(neighbor);
//                 }
//             }
//         }
//     }

//     return true;
// };

// let roads = [[0,6,7],[0,1,2],[1,2,3],[1,3,3],[6,3,3],[3,5,1],[6,5,1],[2,5,1],[0,4,5],[4,6,2]]
// console.log(numberOfWaysToArriveAtDestination(roads, 7));

//NOT Shortest path so use dfs

// function pathMoreThanDistanceK(adj, k) {

//     let V = adj.length;

//     let visited = Array(V).fill(false);

//     function dfs(node, remainingK) {

//         // path found
//         if (remainingK <= 0) {
//             return true;
//         }

//         visited[node] = true;

//         for (let [neighbor, weight] of adj[node]) {

//             // avoid cycle
//             if (!visited[neighbor]) {

//                 // explore further
//                 if (dfs(neighbor, remainingK - weight)) {
//                     return true;
//                 }
//             }
//         }

//         // backtrack
//         visited[node] = false;

//         return false;
//     }

//     return dfs(0, k);
// }

// function minTimeToRotTomatoes(matrix) {
//     if (!matrix || matrix.length === 0) return 0;

//     const rows = matrix.length;
//     const cols = matrix[0].length;
//     const queue = [];
//     let freshCount = 0;

//     // Step 1: Initialize the queue with all initially rotten tomatoes
//     // and count the total fresh tomatoes.
//     for (let r = 0; r < rows; r++) {
//         for (let c = 0; c < cols; c++) {
//             if (matrix[r][c] === 2) {
//                 queue.push([r, c, 0]); // [row, col, time]
//             } else if (matrix[r][c] === 1) {
//                 freshCount++;
//             }
//         }
//     }

//     // If there are no fresh tomatoes to begin with, time required is 0.
//     if (freshCount === 0) return 0;

//     let minutesElapsed = 0;
    
//     // Direction vectors for moving up, down, left, and right
//     const directions = [
//         [-1, 0], // Up
//         [1, 0],  // Down
//         [0, -1], // Left
//         [0, 1]   // Right
//     ];

//     // Step 2: Process the queue (BFS)
//     while (queue.length > 0) {
//         const [r, c, time] = queue.shift();
//         minutesElapsed = time;

//         for (const [dr, dc] of directions) {
//             const newRow = r + dr;
//             const newCol = c + dc;

//             // Check boundaries and if the neighboring tomato is fresh
//             if (
//                 newRow >= 0 && newRow < rows &&
//                 newCol >= 0 && newCol < cols &&
//                 matrix[newRow][newCol] === 1
//             ) {
//                 // Rot the fresh tomato
//                 matrix[newRow][newCol] = 2;
//                 freshCount--;
//                 // Push the newly rotten tomato to the queue with incremented time
//                 queue.push([newRow, newCol, time + 1]);
//             }
//         }
//     }

//     // Step 3: Check if any fresh tomatoes are left isolated
//     return freshCount === 0 ? minutesElapsed : -1;
// }

// // --- Example Test Case ---
// const A = [
//     [2, 1, 1],
//     [1, 1, 0],
//     [0, 1, 1]
// ];

// console.log(minTimeToRotTomatoes(A)); // Output: 4
