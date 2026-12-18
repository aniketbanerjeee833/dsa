//sorted array make bst

// class Node {
//     constructor(value) {
//         this.value = value;
//         this.left = null;   // Points to smaller values
//         this.right = null;  // Points to larger values
//     }
// }
// function sortedArrayToBST(arr, start = 0, end = arr.length - 1) {
//     if (start > end) return null;

//     // Find middle element to maintain balance
//     const mid = Math.floor((start + end) / 2);
//     const node = new Node(arr[mid]);

//     // Recursively build subtrees
//     node.left = sortedArrayToBST(arr, start, mid - 1);
//     node.right = sortedArrayToBST(arr, mid + 1, end);

//     return node;
// }

// Usage:

// function searchBST(root, val) {
//     if (!root) return null;

//     if (root.val === val) return root;

//     if (val < root.val) {
//         return searchBST(root.left, val);
//     }

//     return searchBST(root.right, val);
// }
// largest number>k
// function findFloor(root, key) {

//     let floor = -1;

//     while (root) {

//         if (root.val === key) {
//             return root.val;
//         }

//         if (root.val < key) {

//             floor = root.val;
//             root = root.right;

//         } else {

//             root = root.left;
//         }
//     }

//     return floor;
// }
// function inorderRecursive(root) {
//     const result = [];
    
//     function traverse(node) {
//         if (!node) return;
        
//         traverse(node.left);  // 1. Visit Left
//         result.push(node.value); // 2. Visit Root
//         traverse(node.right); // 3. Visit Right
//     }
    
//     traverse(root);
//     return result;
// }

// function kthSmallest(root, k) {

//     let count = 0;
//     let answer = null;

//     function inorder(node) {

//         if (!node || answer !== null) {
//             return;
//         }

//         inorder(node.left);

//         count++;

//         if (count === k) {

//             answer = node.val;
//             return;
//         }

//         inorder(node.right);
//     }

//     inorder(root);

//     return answer;
// }
    //     10
    //    /  \
    //   5    15
    //       /
    //      6
// Every node has a valid range.

// Root:

// (-∞, +∞)

// Node 5:

// (-∞, 10)

// Node 15:

// (10, +∞)

// Node 6:

// (10, 15)

// 6 violates range.

// function isValidBST(root) {

//     function dfs(node, min, max) {

//         if (!node) return true;

//         if (node.val <= min || node.val >= max) {
//             return false;
//         }

//         return (
//             dfs(node.left, min, node.val) &&
//             dfs(node.right, node.val, max)
//         );
//     }

//     return dfs(root, -Infinity, Infinity);
// }
// Successor = smallest value > key so right
//Successor
// Current node can be successor.

// Store it and move left to find a smaller better answer.
// Need next bigger value

// if(key < node)
//     store node
//     go left
// else
//     go right


//Predecessor
// if(key > node)
//     store node
//     go right
// else
//     go left
// function successor(root, key) {

//     let ans = null;

//     while (root) {

//         if (key < root.val) {

//             ans = root;
//             root = root.left;

//         } else {

//             root = root.right;
//         }
//     }

//     return ans;
// }

// function predecessor(root, key) {

//     let ans = null;

//     while (root) {

//         if (key > root.val) {

//             ans = root;
//             root = root.right;

//         } else {

//             root = root.left;
//         }
//     }

//     return ans;
// }