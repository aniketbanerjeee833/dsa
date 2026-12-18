
// function buildCompleteTree(arr, i = 0) {
//   // Base case: if index is out of bounds, no node exists
//   if (i >= arr.length) return null;

//   // Create the parent node
//   const root = new TreeNode(arr[i]);

//   // Recursively build left and right subtrees
//   root.left = buildCompleteTree(arr, 2 * i + 1);
//   root.right = buildCompleteTree(arr, 2 * i + 2);

//   return root;
// }

//for sorted  use it
//   function buildBalancedTree(arr, start, end) {
//         if (start > end) return null;

//         // Choose the middle element to keep the tree balanced
//         const mid = Math.floor((start + end) / 2);
//         const node = new TreeNode(arr[mid]);

//         // Recursively build left and right subtrees
//         node.left = buildBalancedTree(arr, start, mid - 1);
//         node.right = buildBalancedTree(arr, mid + 1, end);

//         return node;
//     }
//Use path.pop when i need all paths
// DFS(node){

//     get info from left child

//     get info from right child

//     combine

//     maybe update global answer

//     return info parent needs
// }
//Use path.pop when i need all paths
// path.push_back(node->data);

// if(found)
//     return true;

// path.pop_back();

// return false;

// Pre-order
// process(node);

// dfs(left);
// dfs(right);

// Use when:

// "Do something with the current node."

// Examples:

// Print
// Path Sum
// Root-to-leaf paths
// Post-order
// dfs(left);
// dfs(right);

// process(node);

// Use when:

// "I cannot decide about this node until I know what happened to its children."

// Examples:

// Delete leaves
// Remove zero nodes
// Tree pruning
// Height
// Diameter
// Maximum Path Sum
// Balance checking

// In these problems, each node asks:

// "What information do I need from my children?"
// Most Common "return to parent" tree problems
// Height
// Diameter
// Maximum Path Sum
// Balanced Tree
// Longest Univalue Path
// Longest Increasing Path
// Root to Node Path
// LCA
// Path Sum (exists?)

// Type 2: Explore all nodes
//Use path.pop when i need all paths
// Examples:

// Count nodes
// Sum nodes
// Min depth (your preferred version)
// Root-to-leaf paths
// Path Sum existence

// In these problems, children don't need to return anything useful.
// function minDepth(root) {
//     if (!root) return 0;

//     let ans = Infinity;

//     function dfs(node, depth) {
//         if (!node) return;

//         // Leaf node
//         if (!node.left && !node.right) {
//             ans = Math.min(ans, depth);
//             return;
//         }

//         dfs(node.left, depth + 1);
//         dfs(node.right, depth + 1);
//     }

//     dfs(root, 1);

//     return ans;
// }
// function removeZeroNodes(root) {
//     // Base case: if the node is null, return null
//     if (root === null) {
//         return null;
//     }

//     // Process subtrees first (Post-order traversal)
//     root.left = removeZeroNodes(root.left);
//     root.right = removeZeroNodes(root.right);

//     // If it is a leaf node and its value is 0, delete it by returning null
//     if (root.val === 0 && root.left === null && root.right === null) {
//         return null;
//     }

//     // Return the updated node
//     return root;
// }

// function deepestLeftLeafNode(root) {

//     let maxDepth = -1;
//     let ans = -1;

//     function dfs(node, depth, isLeft) {

//         if (!node) return;

//         // left leaf
//         if (
//             isLeft &&
//             !node.left &&
//             !node.right
//         ) {
//             if (depth > maxDepth) {
//                 maxDepth = depth;
//                 ans = node.val;
//             }
//             else if (
//                 depth === maxDepth &&
//                 node.val > ans
//             ) {
//                 ans = node.val;
//             }
//         }

//         dfs(node.left, depth + 1, true);
//         dfs(node.right, depth + 1, false);
//     }

//     dfs(root, 0, false);

//     return ans;
// }
//TREE TEMPALTE
    //   1  
//  / \
//      2   3
//     /
//    4

// Left path:

// 1 → 2 → 4

// Length = 3

// Right path:

// 1 → 3

// Length = 2

// Height should be:

// 3

// Therefore choose:

// Math.max(left,right)
// function height(root){

//     if(!root) return 0;

//     let left = height(root.left);
//     let right = height(root.right);

//     return 1 + Math.max(left,right);
// }
// function diameter(root){

//     let ans = 0;

//     function dfs(node){

//         if(!node) return 0;

//         let left = dfs(node.left);
//         let right = dfs(node.right);

//         ans = Math.max(ans,left+right);

//         return 1 + Math.max(left,right);
//     }

//     dfs(root);

//     return ans;
// }


// function checkSumTree(root) {
//   let isSumTreeValid = true;

//   function calculateSumAndVerify(node) {
//     // Base Case 1: Empty tree is a sum tree (sum = 0)
//     if (node === null) {
//       return 0;
//     }

//     // Base Case 2: Leaf node is a sum tree (returns its own value)
//     if (node.left === null && node.right === null) {
//       return node.val;
//     }

//     // Early exit if a mismatch was already found in subtrees
//     if (!isSumTreeValid) return 0;

//     // Post-Order: Get sums from left and right subtrees
//     const leftSum = calculateSumAndVerify(node.left);
//     const rightSum = calculateSumAndVerify(node.right);

//     // Core Check: Parent value must equal the total sum of left and right subtrees
//     if (node.val !== leftSum + rightSum) {
//       isSumTreeValid = false;
//     }

//     // Return total sum of this entire subtree back to its parent node
//     return node.val + leftSum + rightSum;
//   }

//   calculateSumAndVerify(root);
//   return isSumTreeValid;
// }

// function longestIncreasingPath(root) {

//     let ans = 0;

//     function dfs(node) {

//         if (!node) return 0;

//         let curr = 1;

//         let left = dfs(node.left);
//         let right = dfs(node.right);

//         if (
//             node.left &&
//             node.left.val > node.val
//         ) {
//             curr = Math.max(curr, left + 1);
//         }

//         if (
//             node.right &&
//             node.right.val > node.val
//         ) {
//             curr = Math.max(curr, right + 1);
//         }

//         ans = Math.max(ans, curr);

//         return curr;
//     }

//     dfs(root);

//     return ans;
// }
// For Maximum Path Sum, the intuition is:

// A path passing through current node can use:
// left branch + node + right branch

// But when returning to parent, you cannot return both sides.

// Parent can only continue through one branch.
// function maxPathSum(root){

//     let ans = -Infinity;

//     function dfs(node){

//         if(!node) return 0;

//         let left =Math.max(0,dfs(node.left));

//         let right =Math.max(0,dfs(node.right));

//         ans = Math.max(
//             ans,
//             left +
//             right +
//             node.val
//         );

//         return node.val +Math.max(left,right);
//     }

//     dfs(root);

//     return ans;
// }
// Height	1 + max(left,right)
// Diameter	1 + max(left,right)
// Balanced Tree	1 + max(left,right)
// Max Path Sum	node.val + max(left,right)
// Count Nodes	1 + left + right
// Sum Tree	node.val + left + right

// Notice:

// Path problems → usually max(left,right)
// Counting/Summing problems → usually left + right
// function solve(node) {
//   if (!node) return;

//   let left = solve(node.left);
//   let right = solve(node.right);

//   // combine answers

//   return something;
// }
// class TreeNode {
//     constructor(val, left = null, right = null) {
//         this.val = val;
//         this.left = left;
//         this.right = right;
//     }
// }

// function replaceWithChildSum(root) {
//     // Base case: if node is empty, its sum contribution is 0
//     if (root === null) return 0;

//     // Base case: if it is a leaf node, keep its original value but return it
//     if (root.left === null && root.right === null) {
//         return root.val;
//     }

//     // Recursively process left and right subtrees
//     const leftSum = replaceWithChildSum(root.left);
//     const rightSum = replaceWithChildSum(root.right);

//     // Replace parent value with the sum of its children
//     root.val = leftSum + rightSum;

//     // Return the new value so the grandparent can use it
//     return root.val;
// }

//replace with greater sum
// function replaceWithGreaterSum(root) {

//     let sum = 0;

//     function reverseInorder(node) {

//         if (!node) return;

//         reverseInorder(node.right);

//         let original = node.val;

//         node.val = sum;

//         sum += original;

//         reverseInorder(node.left);
//     }

//     reverseInorder(root);

//     return root;
// }
// function widthOfBinaryTree(root) {
//   if (!root) return 0;

//   let maxWidth = 0;
//   let queue = [[root, 0]]; // [node, index]

//   while (queue.length) {
//     let size = queue.length;
//     let start = queue[0][1];
//     let end = queue[queue.length - 1][1];

//     maxWidth = Math.max(maxWidth, end - start + 1);

//     for (let i = 0; i < size; i++) {
//       let [node, idx] = queue.shift();

//       // normalize index (important to avoid overflow)
//       let normalized = idx - start;

//       if (node.left) queue.push([node.left, 2 * normalized]);
//       if (node.right) queue.push([node.right, 2 * normalized + 1]);
//     }
//   }

//   return maxWidth;
// }
// Calculated Positioning: Instead of reversing the array at the end of a level (which adds extra steps),
//  the code allocates an array of the exact size needed (new Array(size)). 
// It then computes the exact index for each value:When leftToRight is true: 
// Elements fill the array normally from left to right (index = i).
// When leftToRight is false: Elements fill the array backward from right to left (index = size - 1 - i)
// function zigzagLevelOrder(root) {
//     if (!root) return [];

//     const result = [];
//     const queue = [root];

//     let leftToRight = true;

//     while (queue.length) {
//         const size = queue.length;
//         const level = new Array(size);

//         for (let i = 0; i < size; i++) {
//             const node = queue.shift();

//             let index = leftToRight
//                 ? i
//                 : size - 1 - i;

//             level[index] = node.val;

//             if (node.left) queue.push(node.left);
//             if (node.right) queue.push(node.right);
//         }

//         result.push(level);
//         leftToRight = !leftToRight; // Flip the direction for the next level
//     }

//     return result;
// }

// function levelOrder(root) {
//   if (!root) return [];

//   let result = [];
//   let queue = [root];

//   while (queue.length) {
//     let size = queue.length;
//     let level = [];

//     for (let i = 0; i < size; i++) {
//       let node = queue.shift();
//       level.push(node.val);

//       if (node.left) queue.push(node.left);
//       if (node.right) queue.push(node.right);
//     }

//     result.push(level);
//   }

//   return result;
// }


// function largestValues(root) {
//   if (!root) return [];

//   let result = [];
//   let queue = [root];

//   while (queue.length) {
//     let size = queue.length;
//     // FIX 1: Reset maxValue to -Infinity at the start of EVERY level
//     let maxValue = -Infinity; 

//     for (let i = 0; i < size; i++) {
//       let node = queue.shift();

//       // FIX 2: Just update the maxValue, don't push to result yet
//       if (node.val > maxValue) {
//         maxValue = node.val;
//       }

//       if (node.left) queue.push(node.left);
//       if (node.right) queue.push(node.right);
//     }

//     // FIX 3: Push the single largest value of this level to the result
//     result.push(maxValue);
//   }

//   return result;
// }




//Push AFTER the for loop (Level Aggregates)
//Level by level go

// function maxLevelSum(root) {

//     if (!root) return 0;

//     let queue = [root];

//     let maxSum = -Infinity;
//     let answerLevel = 1;
//     let level = 1;

//     while (queue.length) {

//         let size = queue.length;
//         let currSum = 0;

//         for (let i = 0; i < size; i++) {

//             let node = queue.shift();

//             currSum += node.val;

//             if (node.left) queue.push(node.left);
//             if (node.right) queue.push(node.right);
//         }

//         if (currSum > maxSum) {
//             maxSum = currSum;
//             answerLevel = level;
//         }

//         level++;
//     }

//     return answerLevel;
// }
// function reverseAlternateLevels(root) {

//     if (!root) return root;

//     let queue = [root];

//     let level = 1;

//     while (queue.length) {

//         let size = queue.length;

//         let currentLevelNodes = [];

//         for (let i = 0; i < size; i++) {

//             let node = queue.shift();

//             currentLevelNodes.push(node);

//             if (node.left)
//                 queue.push(node.left);

//             if (node.right)
//                 queue.push(node.right);
//         }

//         if (level % 2 === 0) {

//             let values =
//                 currentLevelNodes.map(
//                     node => node.val
//                 );

//             values.reverse();

//             for (let i = 0;
//                  i < currentLevelNodes.length;
//                  i++) {

//                 currentLevelNodes[i].val =
//                     values[i];
//             }
//         }

//         level++;
//     }

//     return root;
// } 
// Definition for a binary tree node
// class TreeNode {
//     constructor(val = 0, left = null, right = null) {
//         this.val = val;
//         this.left = left;
//         this.right = right;
//     }
// }

// // Helper function to check if a node is a leaf node
// function isLeaf(node) {
//     return node !== null && node.left === null && node.right === null;
// }

// // Helper function to collect left boundary (excluding leaf nodes)
// function addLeftBoundary(root, result) {
//     let curr = root.left;
//     while (curr) {
//         if (!isLeaf(curr)) {
//             result.push(curr.val);
//         }
//         // Move left if possible; otherwise, move right
//         if (curr.left) {
//             curr = curr.left;
//         } else {
//             curr = curr.right;
//         }
//     }
// }

// // Helper function to collect all leaf nodes using Inorder Traversal
// function addLeaves(root, result) {
//     if (root === null) return;
    
//     if (isLeaf(root)) {
//         result.push(root.val);
//         return;
//     }
    
//     addLeaves(root.left, result);
//     addLeaves(root.right, result);
// }

// // Helper function to collect right boundary (excluding leaf nodes) in reverse
// function addRightBoundary(root, result) {
//     let curr = root.right;
//     let tempStack = [];
    
//     while (curr) {
//         if (!isLeaf(curr)) {
//             tempStack.push(curr.val);
//         }
//         // Move right if possible; otherwise, move left
//         if (curr.right) {
//             curr = curr.right;
//         } else {
//             curr = curr.left;
//         }
//     }
    
//     // Add elements in reverse order to get bottom-to-top traversal
//     while (tempStack.length > 0) {
//         result.push(tempStack.pop());
//     }
// }

// // Main function to perform Boundary Traversal
// function boundaryTraversal(root) {
//     let result = [];
//     if (root === null) return result;

//     // 1. Add root node if it's not a leaf
//     if (!isLeaf(root)) {
//         result.push(root.val);
//     }

//     // 2. Add left boundary
//     addLeftBoundary(root, result);

//     // 3. Add all leaf nodes
//     addLeaves(root, result);

//     // 4. Add right boundary
//     addRightBoundary(root, result);

//     return result;
// }



// const root = new TreeNode(1);
// root.left = new TreeNode(2);
// root.right = new TreeNode(3);
// root.left.left = new TreeNode(4);
// root.left.right = new TreeNode(5);
// root.right.right = new TreeNode(6);
// root.left.right.left = new TreeNode(7);
// root.left.right.right = new TreeNode(8);

// console.log(boundaryTraversal(root)); 
// Output: [1, 2, 4, 7, 8, 6, 3]

// function getTreeViews(root) {
//     const leftView = [];
//     const rightView = [];
    
//     if (!root) return { leftView, rightView };

//     const queue = [root];

//     while (queue.length > 0) {
//         const levelSize = queue.length;

//         for (let i = 0; i < levelSize; i++) {
//             const currentNode = queue.shift();

//             // 1. If it's the FIRST node of the level, it belongs to the Left View
//             if (i === 0) {
//                 leftView.push(currentNode.val);
//             }

//             // 2. If it's the LAST node of the level, it belongs to the Right View
//             if (i === levelSize - 1) {
//                 rightView.push(currentNode.val);
//             }

//             // Push children to the queue for the next level
//             if (currentNode.left) queue.push(currentNode.left);
//             if (currentNode.right) queue.push(currentNode.right);
//         }
//     }

//     return { leftView, rightView };
// }

// function topView(root) {
//     if (!root) return [];

//     const map = new Map();
//     const queue = [[root, 0]];

//     while (queue.length) {
//         const [node, hd] = queue.shift();

//         if (!map.has(hd)) {
//             map.set(hd, node.val);
//         }

//         if (node.left) {
//             queue.push([node.left, hd - 1]);
//         }

//         if (node.right) {
//             queue.push([node.right, hd + 1]);
//         }
//     }

//     return [...map.entries()]
//         .sort((a, b) => a[0] - b[0])
//         .map(([_, val]) => val);
// }
// function bottomView(root) {
//     if (!root) return [];

//     const map = new Map();
//     const queue = [[root, 0]];

//     while (queue.length) {
//         const [node, hd] = queue.shift();

//         map.set(hd, node.val);

//         if (node.left) {
//             queue.push([node.left, hd - 1]);
//         }

//         if (node.right) {
//             queue.push([node.right, hd + 1]);
//         }
//     }

//     return [...map.entries()]
//         .sort((a, b) => a[0] - b[0])
//         .map(([_, val]) => val);
// }

// function distanceK(root, target, k) {

//   let parent = new Map();

//   // Step 1: Store parents
//   function markParents(node, par) {
//     if (!node) return;

//     parent.set(node, par);

//     markParents(node.left, node);
//     markParents(node.right, node);
//   }

//   markParents(root, null);

//   // Step 2: BFS
//   let queue = [target];

//   let visited = new Set();

//   visited.add(target);

//   let distance = 0;

//   while (queue.length) {

//     let size = queue.length;

//     if (distance === k) break;

//     distance++;

//     for (let i = 0; i < size; i++) {

//       let node = queue.shift();

//       let neighbors = [
//         node.left,
//         node.right,
//         parent.get(node)
//       ];

//       for (let nei of neighbors) {

//         if (nei && !visited.has(nei)) {

//           visited.add(nei);

//           queue.push(nei);
//         }
//       }
//     }
//   }

//   return queue.map(node => node.val);
// }

// function changeTree(root) {
//   if (!root) return;

//   let child = 0;

//   if (root.left) child += root.left.val;
//   if (root.right) child += root.right.val;

//   if (child < root.val) {
//     if (root.left) root.left.val = root.val;
//     if (root.right) root.right.val = root.val;
//   }

//   changeTree(root.left);
//   changeTree(root.right);

//   let total = 0;

//   if (root.left) total += root.left.val;
//   if (root.right) total += root.right.val;

//   if (root.left || root.right) {
//     root.val = total;
//   }
// }

// function isLeafNode(node) {
//     return node.left === null && node.right === null;
// }

// function rootToLeafPaths(root) {

//     let result = [];
//     let path = [];

//     function dfs(node) {

//         if (!node) return;

//         // include current node
//         path.push(node.val);

//         // leaf node
//         if (isLeafNode(node)) {

//             // store copy
//             result.push([...path]);

//         } else {

//             dfs(node.left);
//             dfs(node.right);
//         }

//         // backtrack
//         path.pop();
//     }

//     dfs(root);

//     return result;
// }

//RETUN t/F
// function pathInATree(root, x) {

//     let path = [];

//     function dfs(node) {

//         if (!node) return false;

//         path.push(node.val);

//         if (node.val === x) {
//             return true;
//         }

//         if (dfs(node.left) || dfs(node.right)) {
//             return true;
//         }

//         path.pop();

//         return false;
//     }

//     dfs(root);

//     return path;
// }

// function isLeafNode(node) {
//     return node.left === null && node.right === null;
// }

// function longestUnivaluePath(root) {

//     let ans = 0;

//     function dfs(node) {

//         if (!node) return 0;

//         // get longest path from left/right
//         let left = dfs(node.left);
//         let right = dfs(node.right);

//         let leftPath = 0;
//         let rightPath = 0;

//         // extend left path
//         if (node.left && node.left.val === node.val) {
//             leftPath = left + 1;
//         }

//         // extend right path
//         if (node.right && node.right.val === node.val) {
//             rightPath = right + 1;
//         }

//         // path passing through current node
//         ans = Math.max(ans, leftPath + rightPath);

//         // return longest single side
//         return Math.max(leftPath, rightPath);
//     }

//     dfs(root);

//     return ans;
// }
//CHECK ALL LEAF NODES SAME LEVEL OR NOT
// function isLeafNode(node) {
//     return node.left === null && node.right === null;
// }

// function allLeavesSameLevel(root) {

//     if (!root) return true;

//     let queue = [root];
//     let level = 0;

//     let firstLeafLevel = -1;

//     while (queue.length) {

//         let size = queue.length;

//         for (let i = 0; i < size; i++) {

//             let node = queue.shift();

//             if (!node.left && !node.right) {

//                 if (firstLeafLevel === -1) {
//                     firstLeafLevel = level;
//                 }
//                 else if (firstLeafLevel !== level) {
//                     return false;
//                 }
//             }

//             if (node.left)
//                 queue.push(node.left);

//             if (node.right)
//                 queue.push(node.right);
//         }

//         level++;
//     }

//     return true;
// }

// function deleteLeafNodes(root, x) {

//     if (root === null) return null;

//     // process left and right subtree first
//     root.left = deleteLeafNodes(root.left, x);
//     root.right = deleteLeafNodes(root.right, x);

//     // check if current node became leaf
//     if (
//         root.left === null &&
//         root.right === null &&
//         root.val === x
//     ) {
//         return null;
//     }

//     return root;
// }
// function countNodes(root) {

//     if (root === null) return 0;

//     return (
//         1 +
//         countNodes(root.left) +
//         countNodes(root.right)
//     );
// }

// function findSumPaths(root, target) {

//     let count = 0;
//     let path = [];

//     function dfs(node) {

//         if (!node) return;

//         path.push(node.val);

//         let sum = 0;

//         // Check all downward paths ending at current node
//         for (let i = path.length - 1; i >= 0; i--) {

//             sum += path[i];

//             if (sum === target) {
//                 count++;
//             }
//         }

//         dfs(node.left);
//         dfs(node.right);

//         path.pop();
//     }

//     dfs(root);

//     return count;
// }
// function KSumPaths(root, k) {

//     let result = [];

//     function dfs(node, sum, path) {

//         if (!node) return;

//         path.push(node.val);

//         sum += node.val;

//         // leaf node
//         if (!node.left && !node.right) {

//             if (sum === k) {
//                 result.push([...path]);
//             }
//         }

//         dfs(node.left, sum, path);

//         dfs(node.right, sum, path);

//         path.pop();
//     }

//     dfs(root, 0, []);

//     return result;
// }
// function findSumPaths(root, target) {

//     const prefix = new Map();

//     prefix.set(0, 1);

//     function dfs(node, currSum) {

//         if (!node) return 0;

//         currSum += node.val;

//         let count =
//             prefix.get(currSum - target) || 0;

//         prefix.set(
//             currSum,
//             (prefix.get(currSum) || 0) + 1
//         );

//         count += dfs(node.left, currSum);

//         count += dfs(node.right, currSum);

//         // Backtrack
//         prefix.set(
//             currSum,
//             prefix.get(currSum) - 1
//         );

//         return count;
//     }

//     return dfs(root, 0);
// }
//CHECK COMPLETE OR NOT 
// 1
// 2
// 3
// 4
// NULL
// NULL
// 7 after null root means incomplete
// function isCompleteTree(root) {

//     if (!root) return true;

//     let queue = [root];

//     let foundNull = false;

//     while (queue.length) {

//         let node = queue.shift();

//         if (node === null) {

//             foundNull = true;
//         }
//         else {

//             if (foundNull)
//                 return false;

//             queue.push(node.left);
//             queue.push(node.right);
//         }
//     }

//     return true;
// }

// function replaceWithGreaterSum(root) {

//     let sum = 0;

//     function reverseInorder(node) {

//         if (!node) return;

//         reverseInorder(node.right);

//         let original = node.val;

//         node.val = sum;

//         sum += original;

//         reverseInorder(node.left);
//     }

//     reverseInorder(root);

//     return root;
// }

// function removeLeafNodes(root) {

//     if (!root) return null;

//     if (root.children.length === 0)
//         return null;

//     let newChildren = [];

//     for (let child of root.children) {

//         let updatedChild =removeLeafNodes(child);

//         if (updatedChild) {
//             newChildren.push(updatedChild);
//         }
//     }

//     root.children = newChildren;

//     return root;
// }
// function bfs(start, adj) {

//     let n = adj.length;

//     let visited = Array(n).fill(false);

//     let queue = [[start, 0]];

//     visited[start] = true;

//     let farthestNode = start;
//     let maxDistance = 0;

//     while (queue.length) {

//         let [node, dist] = queue.shift();

//         if (dist > maxDistance) {
//             maxDistance = dist;
//             farthestNode = node;
//         }

//         for (let nei of adj[node]) {

//             if (!visited[nei]) {

//                 visited[nei] = true;

//                 queue.push([nei, dist + 1]);
//             }
//         }
//     }

//     return [farthestNode, maxDistance];
// }
// function longestPath(edges, n) {

//     let adj = Array.from(
//         { length: n },
//         () => []
//     );

//     for (let [u, v] of edges) {

//         adj[u].push(v);

//         adj[v].push(u);
//     }

//     let [A] = bfs(0, adj);

//     let [, diameter] = bfs(A, adj);

//     return diameter;
// }

//if parent not included include children

// function maxSubsetSum(root) {

//     function dfs(node) {

//         if (!node) {
//             return [0, 0];
//         }

//         let [leftInclude, leftExclude] =
//             dfs(node.left);

//         let [rightInclude, rightExclude] =
//             dfs(node.right);

//         let include =
//             node.val +
//             leftExclude +
//             rightExclude;

//         let exclude =
//             Math.max(
//                 leftInclude,
//                 leftExclude
//             ) +
//             Math.max(
//                 rightInclude,
//                 rightExclude
//             );

//         return [include, exclude];
//     }

//     let [include, exclude] =
//         dfs(root);

//     return Math.max(
//         include,
//         exclude
//     );
// }

// Definition for a binary tree node
// class TreeNode {
//     constructor(val = 0, left = null, right = null) {
//         this.val = val;
//         this.left = left;
//         this.right = right;
//     }
// }


// function isChildrenSumProperty(root) {
//     // 1. Base cases: Empty tree or leaf node automatically satisfy the property
//     if (root === null || (root.left === null && root.right === null)) {
//         return true;
//     }

//     let sum = 0;

//     // 2. Accumulate values from existing children
//     if (root.left !== null) {
//         sum += root.left.val;
//     }
//     if (root.right !== null) {
//         sum += root.right.val;
//     }

//     // 3. Check current node condition and recursively check subtrees
//     return (
//         root.val === sum && 
//         isChildrenSumProperty(root.left) && 
//         isChildrenSumProperty(root.right)
//     );
// }

// function isSymmetricIterative(root) {
//     if (!root) return true;
    
//     const queue = [root.left, root.right];
    
//     while (queue.length > 0) {
//         const leftNode = queue.shift();
//         const rightNode = queue.shift();
        
//         // If both are null, continue to the next pair
//         if (!leftNode && !rightNode) continue;
        
//         // If one is null or values don't match, it's not symmetric
//         if (!leftNode || !rightNode || leftNode.val !== rightNode.val) {
//             return false;
//         }
        
//         // Push the children in the correct mirrored order
//         queue.push(leftNode.left, rightNode.right);
//         queue.push(leftNode.right, rightNode.left);
//     }
    
//     return true;
// }
// function boundaryTraversal(root){

//     if(!root) return [];

//     let boundary = [];

//     function isLeaf(node){
//         return node && !node.left && !node.right;
//     }

//     boundary.push(root.val);

//     // Left Boundary
//     let curr = root.left;

//     while(curr){
//         if(!isLeaf(curr)){
//             boundary.push(curr.val);
//         }

//         curr = curr.left ? curr.left : curr.right;
//     }

//     // Leaves
//     function addLeaves(node){
//         if(!node) return;

//         if(isLeaf(node)){
//             boundary.push(node.val);
//             return;
//         }

//         addLeaves(node.left);
//         addLeaves(node.right);
//     }

//     addLeaves(root);

//     // Right Boundary
//     let temp = [];
//     curr = root.right;

//     while(curr){
//         if(!isLeaf(curr)){
//             temp.push(curr.val);
//         }

//         curr = curr.right ? curr.right : curr.left;
//     }

//     for(let i=temp.length-1;i>=0;i--){
//         boundary.push(temp[i]);
//     }

//     return boundary;
// }

// function maxIncreasingPath(root) {

//     let ans = 0;

//     function dfs(node, prev, len) {

//         if (!node) return;

//         if (node.val === prev + 1) {
//             len++;
//         } else {
//             len = 1;
//         }

//         ans = Math.max(ans, len);

//         dfs(node.left, node.val, len);
//         dfs(node.right, node.val, len);
//     }

//     dfs(root, -Infinity, 0);

//     return ans;
// }
// function invertTreeIterative(root) {
//     if (root === null) return null;

//     // Initialize a queue with the root node
//     const queue = [root];

//     while (queue.length > 0) {
//         // Remove the first node from the queue
//         const current = queue.shift();

//         // Swap its pointers
//         [current.left, current.right] = [current.right, current.left];

//         // Push existing children into the queue for the next levels
//         if (current.left !== null) queue.push(current.left);
//         if (current.right !== null) queue.push(current.right);
//     }

//     return root;
// }
// var reverseOddLevels = function(root) {

//     if (!root) return null;

//     let queue = [root];
//     let level = 0;

//     while (queue.length) {

//         let size = queue.length;
//         let nodes = [];

//         for (let i = 0; i < size; i++) {

//             let node = queue.shift();

//             nodes.push(node);

//             if (node.left) queue.push(node.left);
//             if (node.right) queue.push(node.right);
//         }

//         // Reverse values at odd level
//         if (level % 2 === 1) {

//             let i = 0;
//             let j = nodes.length - 1;

//             while (i < j) {

//                 [nodes[i].val, nodes[j].val] =
//                 [nodes[j].val, nodes[i].val];

//                 i++;
//                 j--;
//             }
//         }

//         level++;
//     }

//     return root;
// };
// function replaceParentWithChildSumBFS(root) {
//   if (!root) return;

//   const queue = [root];

//   while (queue.length > 0) {
//     const current = queue.shift();

//     // Check if the current node is a leaf node
//     if (!current.left && !current.right) {
//       current.val = 0; // Leaf nodes have no children, sum is 0
//       continue;
//     }

//     let childSum = 0;

//     // Look ahead to the left child
//     if (current.left) {
//       childSum += current.left.val;
//       queue.push(current.left);
//     }

//     // Look ahead to the right child
//     if (current.right) {
//       childSum += current.right.val;
//       queue.push(current.right);
//     }

//     // Update the parent node
//     current.val = childSum;
//   }
// }


// function distanceBetweenNodes(root, a, b) {

//     function lca(node) {
//         if (!node) return null;

//         if (node.val === a || node.val === b)
//             return node;

//         let left = lca(node.left);
//         let right = lca(node.right);

//         if (left && right)
//             return node;

//         return left || right;
//     }

//     function findDistance(node, target, dist) {

//         if (!node) return -1;

//         if (node.val === target)
//             return dist;

//         let left =
//             findDistance(
//                 node.left,
//                 target,
//                 dist + 1
//             );

//         if (left !== -1)
//             return left;

//         return findDistance(
//             node.right,
//             target,
//             dist + 1
//         );
//     }

//     let ancestor = lca(root);

//     return (
//         findDistance(ancestor, a, 0) +
//         findDistance(ancestor, b, 0)
//     );
// }

// function identicalTrees(root1, root2) {

//     if (!root1 && !root2) {
//         return true;
//     }

//     if (!root1 || !root2) {
//         return false;
//     }

//     if (root1.val !== root2.val) {
//         return false;
//     }

//     return identicalTrees(root1.left, root2.left) &&
//            identicalTrees(root1.right, root2.right);
// }
// Go to parent
// Go upward
// Move in any direction
// Nearest node from X
// Distance between nodes
// Burning tree
// Closest leaf from X
// Nodes at distance K from target

// then think:

// Step 1: Build parent map
// Step 2: Treat tree like an undirected graph
// Step 3: BFS/DFS

// Template:

// let parent = new Map();

// function markParents(node, par) {
//     if (!node) return;

//     parent.set(node, par);

//     markParents(node.left, node);
//     markParents(node.right, node);
// }

// Then neighbors become:

// let neighbors = [
//     node.left,
//     node.right,
//     parent.get(node)
// ];

//max distance between 2 nodes
// function treeDiameter(n, edges) {

//     let graph = Array.from(
//         { length: n },
//         () => []
//     );

//     for (let [u, v] of edges) {
//         graph[u].push(v);
//         graph[v].push(u);
//     }

//     function bfs(start) {

//         let queue = [[start, 0]];
//         let visited = new Set([start]);

//         let farthestNode = start;
//         let maxDistance = 0;

//         while (queue.length) {

//             let [node, dist] = queue.shift();

//             if (dist > maxDistance) {
//                 maxDistance = dist;
//                 farthestNode = node;
//             }

//             for (let nei of graph[node]) {

//                 if (!visited.has(nei)) {

//                     visited.add(nei);

//                     queue.push([
//                         nei,
//                         dist + 1
//                     ]);
//                 }
//             }
//         }

//         return [farthestNode, maxDistance];
//     }

//     let [A] = bfs(0);

//     let [, diameter] = bfs(A);

//     return diameter;
// }

/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */

//add one row
// function addOneRow(root, val, depth) {
//     // Edge case: if depth is 1, create a new root
//     if (depth === 1) {
//         return new TreeNode(val, root, null);
//     }

//     // Helper function for DFS tracking current depth
//     function dfs(node, currentDepth) {
//         if (!node) return;

//         // Stop at the parent level (depth - 1)
//         if (currentDepth === depth - 1) {
//             // Save original subtrees
//             const oldLeft = node.left;
//             const oldRight = node.right;

//             // Insert new nodes and link old subtrees
//             node.left = new TreeNode(val, oldLeft, null);
//             node.right = new TreeNode(val, null, oldRight);
//             return;
//         }

//         // Continue searching down the tree
//         dfs(node.left, currentDepth + 1);
//         dfs(node.right, currentDepth + 1);
//     }

//     // Start DFS from root at depth 1
//     dfs(root, 1);
//     return root;
// }
