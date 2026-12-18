class TreeNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
    }
}

// function findSpecialNodes(root) {

//     let result = [];

//     function dfs(node) {

//         if (!node) return;

//         if (node.left && !node.right) {
//             result.push(node.left.val);
//         }

//         if (!node.left && node.right) {
//             result.push(node.right.val);
//         }

//         dfs(node.left);
//         dfs(node.right);
//     }

//     dfs(root);

//     return result;
// }
// function findClosestLeafNodeDistance(root,x){
 

//     let ans = Infinity;
//     function findDistance(node , dist) {

//         if (!node) return -1;

//                if (!node.left && !node.right) {
//             ans = Math.min(ans, dist);
//             return;
//         }

//         let left =
//             findDistance(
//                 node.left,
               
//                 dist + 1
//             );

      

//         return findDistance(
//             node.right,
           
//             dist + 1
//         );
//     }
//     let dist=0
//     findDistance(x,dist)
// }

// function maximumDifferenceNodeAndAncestor(root, target) {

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
//   let queue = [target,0];

//   let visited = new Set();

//   visited.add(target);

//   let distance = 0;

//   while (queue.length) {

//     let size = queue.length;

//     // if (distance === k) break;

//     // distance++;
//     distance=Math.max(distance,dist)

//     for (let i = 0; i < size; i++) {

//       let [node,dist] = queue.shift();

//       let neighbors = [
//         node.left,
//         node.right,
//         parent.get(node)
//       ];

//       for (let nei of neighbors) {

//         if (nei && !visited.has(nei)) {

//           visited.add(nei);

//           queue.push(nei,dist+1);
//         }
//       }
//     }
//   }

//   return distance;
// }
// function isLeafNode(node) {
//     return node.left === null && node.right === null;
// }


// function levelOrderTraversal(root) {
//     // 1. Handle empty tree edge case
//     if (!root) return [];

//     const result = [];
//     let maxlevel=0
//     // 2. Initialize queue with an array containing [node, level]
//     const queue = [[root, 0]];

//     while (queue.length > 0) {
//         // 3. Dequeue the front element
//         const [currentNode, currentLevel] = queue.shift();

//         // 4. Process current node (pushing both value and level to result)
       
       
//             result.push({ val: currentNode.val, level: currentLevel });
            
        
        

//         // 5. Enqueue left child with updated level
//         if (currentNode.left) {
//             queue.push([currentNode.left, currentLevel + 1]);
//         }

//         // 6. Enqueue right child with updated level
//         if (currentNode.right) {
//             queue.push([currentNode.right, currentLevel + 1]);
//         }
//     }

//     return result;
// }
  // let parent = new Map();

  // // Step 1: Store parents
  // function markParents(node, par) {
  //   if (!node) return;

  //   parent.set(node, par);

  //   markParents(node.left, node);
  //   markParents(node.right, node);
  // }



//    function addLeaves(root, result) {
//     console.log(root,result)
//     if (root === null) return;
    
//     if (isLeafNode(root)) {
//         result.push(root.val);
//         return;
//     }
    
//     addLeaves(root.left, result);
//     addLeaves(root.right, result);
// } 

// function boundaryTraversal(root) {
//     let result = [];
   

//     // 3. Add all leaf nodes
//     addLeaves(root, result);

   

//     return result;
// }
// let root = new TreeNode(1);

// root.left = new TreeNode(2);
// root.right = new TreeNode(3);

// // root.left.left = new TreeNode(4);
// // root.left.right = new TreeNode(5);

// root.right.left = new TreeNode(4);
// root.right.right = new TreeNode(5);
// root.right.left.left = new TreeNode(6);
// root.right.right.right = new TreeNode(7);
// root.right.left.left.left = new TreeNode(8);



// root.right.right.right.right = new TreeNode(9)


// function removeLeafNodes(root,target) {
//   // Base case: tree is empty
//   if (root === null) return null;

//   // Base case: node is a leaf (no children)
//   if (root.left === null && root.right === null && root.val===target) {
//     return null; 
//   }

//   // Recursively process left and right subtrees
//   root.left = removeLeafNodes(root.left);
//   root.right = removeLeafNodes(root.right);

//   return root;
// }
// let root = new TreeNode(1);

// root.left = new TreeNode(2);
// root.right = new TreeNode(3);

//  root.left.left = new TreeNode(2);
//  root.left.right = new TreeNode(6);
//  root.right.right = new TreeNode(4);
//  root.right.left = new TreeNode(2);



//  console.log(removeLeafNodes(root,2))



class TreeNode {
    constructor(val) {
        this.val = val;
        this.left = null;
        this.right = null;
    }
}

function recoverTreeBySorting(root) {
    const nodes = [];

    // 1. Collect all nodes in inorder sequence
    function collectInorder(node) {
        if (!node) return;
        collectInorder(node.left);
        nodes.push(node); // Store the node reference, not just the value
        collectInorder(node.right);
    }
    collectInorder(root);

    // 2. Extract and sort the values
    const sortedValues = nodes.map(node => node.val).sort((a, b) => a - b);

    // 3. Reassign the sorted values back to the nodes
    for (let i = 0; i < nodes.length; i++) {
        nodes[i].val = sortedValues[i];
    }
}

// --- Execution Setup ---
let root = new TreeNode(3);
root.left = new TreeNode(1);
root.right = new TreeNode(4);
root.right.left = new TreeNode(2);

// Helper to print values
function printInorder(node) {
    if (!node) return "";
    return `${printInorder(node.left)} ${node.val} ${printInorder(node.right)}`.trim();
}

console.log("Before:", printInorder(root)); // Output: 1 3 2 4

recoverTreeBySorting(root);

console.log("After: ", printInorder(root)); // Output: 1 2 3 4
