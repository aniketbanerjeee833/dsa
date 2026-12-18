////[4,5,6,7,0,1,2] search in rotated sorted array 
//  var search = function(nums, target) {
//     let low = 0;
//     let high = nums.length - 1;

//     while (low <= high) {

//         let mid = Math.floor((low + high) / 2);

//         // Target found
//         if (nums[mid] === target) {
//             return true;
//         }

//         // Cannot determine sorted half due to duplicates
//         if (
//             nums[low] === nums[mid] &&
//             nums[mid] === nums[high]
//         ) {
//             low++;
//             high--;
//         }

//         // Left half is sorted
//         else if (nums[low] <= nums[mid]) {

//             if (target >= nums[low] && target < nums[mid]) {
//                 high = mid - 1;
//             } else {
//                 low = mid + 1;
//             }
//         }

//         // Right half is sorted
//         else {

//             if (target > nums[mid] && target <= nums[high]) {
//                 low = mid + 1;
//             } else {
//                 high = mid - 1;
//             }
//         }
//     }

//     return false;
// };
// var findPeakElement = function(nums) {
//     let low = 0;
//     let high = nums.length - 1;

//     while (low < high) {
//         let mid = Math.floor((low + high) / 2);

//         if (nums[mid] < nums[mid + 1]) {
//             // Increasing slope: peak is on the right
//             low = mid + 1;
//         } else {
//             // Decreasing slope: peak is at mid or on the left
//             high = mid;
//         }
//     }

//     return low;
// };

// function solve(arr) {
//   let l = MIN_POSSIBLE;
//   let r = MAX_POSSIBLE;

//   function can(mid) {
//     // return true or false
//   }

//   while (l < r) {
//     let mid = Math.floor((l + r) / 2);

//     if (can(mid)) r = mid;
//     else l = mid + 1;
//   }

//   return l;
// }

// 8. Koko Eating Bananas
// 🧠 Intuition


// 1. Koko chooses one pile per hour.
// 2. She eats k bananas from that pile.
// 3. If the pile has fewer than k bananas, she eats all of them and stops for that hour.
// 4. She cannot eat from another pile in the same hour.
// 5. Find the minimum eating speed k so that she finishes all bananas within h hours.

// - If speed 3 doesn't work, speed 2 and 1 won't work either.
// Therefore:

// FALSE FALSE FALSE TRUE TRUE TRUE
// function minEatingSpeed(piles, h) {
//   let l = 1, r = Math.max(...piles);

//   function canEat(speed) {
//     let time = 0;
//     for (let p of piles) {
//       time += Math.ceil(p / speed);
//     }
//     return time <= h;
//   }

//   while (l < r) {
//     let mid = Math.floor((l + r) / 2);

//     if (canEat(mid)) r = mid;
//     else l = mid + 1;
//   }

//   return l;
// }

// You are given an array called bloomDay.

// Each element represents the day on which a flower blooms.

// You need to make:
// - m = Number of bouquets.
// - k = Number of adjacent flowers required for each bouquet.
// Your task is to find the minimum number of days required to make all m bouquets.

// Rules:
// 1. Flowers must be adjacent to make a bouquet.
// 2. A flower can be used only once.
// 3. A flower can only be used after it blooms.
// 2. Example
// bloomDay = [1, 10, 3, 10, 2]
// m = 3
// k = 1
// 9. Minimum Days to Make Bouquets

// function minDays(bloomDay, m, k) {

//     // Impossible to make enough bouquets
//     if (m * k > bloomDay.length) {
//         return -1;
//     }

//     let l = Math.min(...bloomDay);//min 
//     let r = Math.max(...bloomDay);//max

//     while (l < r) {

//         let mid = Math.floor((l + r) / 2);

//         if (canMake(bloomDay, m, k, mid)) {
//             r = mid;       // Possible: try fewer days
//         } else {
//             l = mid + 1;   // Impossible: need more days
//         }
//     }

//     return l;
// }

// function canMake(bloomDay, m, k, day) {
//     let bouquets = 0;
//     let flowers = 0;

//     for (let i = 0; i < bloomDay.length; i++) {

//         if (bloomDay[i] <= day) {
//             flowers++;

//             if (flowers === k) {
//                 bouquets++;
//                 flowers = 0;
//             }
//         } else {
//             flowers = 0;
//         }
//     }

//     return bouquets >= m;
// }

// console.log(minDays([1, 10, 3, 10, 2], 3, 1));
// Output: 3

// 10. Ship Packages within D Days find minimum cpcity ship

// function canShip(weights, days, capacity) {
//     let daysNeeded = 1;
//     let currentLoad = 0;

//     for (let weight of weights) {
//         if (currentLoad + weight <= capacity) {
//             currentLoad += weight;
//         } else {
//             daysNeeded++;
//             currentLoad = weight;
//         }
//     }

//     return daysNeeded <= days;
// }

// function shipWithinDays(weights, days) {
//     let l = Math.max(...weights); //min time required
//     let r = weights.reduce((sum, weight) => sum + weight, 0);//max time required

//     while (l < r) {
//         let mid = Math.floor((l + r) / 2);

//         if (canShip(weights, days, mid)) {
//             r = mid;       // Possible: try smaller capacity
//         } else {
//             l = mid + 1;   // Impossible: increase capacity
//         }
//     }

//     return l;
// }

// console.log(shipWithinDays(
//     [1,2,3,4,5,6,7,8,9,10],
//     5
// ));

// Output: 15

// 11. Aggressive Cows (🔥 MUST KNOW)
// 🧠 Intuition
// You are given an array stalls representing the positions of stalls in a straight line.

// You are also given an integer cows, representing the number of cows.

// Place all cows into different stalls such that the minimum distance between any two cows is as large as possible.
// Maximize minimum distance Pattern: T T T F F F
// If you can place all cows with minimum distance 4, then you can definitely place them with minimum distance 3, 2, or 1.
// function canPlaceCows(stalls, cows, dist) {
//     let count = 1;
//     let lastPosition = stalls[0];

//     for (let i = 1; i < stalls.length; i++) {

//         if (stalls[i] - lastPosition >= dist) {
//             count++;
//             lastPosition = stalls[i];
//         }

//         if (count >= cows) {
//             return true;
//         }
//     }

//     return false;
// }

// function aggressiveCows(stalls, cows) {
//     stalls.sort((a, b) => a - b);

//     let l = 1;
//     let r = stalls[stalls.length - 1] - stalls[0];//max stalls -min stalls

//     while (l < r) {
//         let mid = Math.ceil((l + r) / 2);

//         if (canPlaceCows(stalls, cows, mid)) {
//             l = mid;
//         } else {
//             r = mid - 1;
//         }
//     }

//     return l;
// }


// function maxDistance(position, m) {
//     position.sort((a, b) => a - b);

//     function canPlace(mid) {
//         let count = 1;
//         let lastPosition = position[0];

//         for (let i = 1; i < position.length; i++) {
//             if (position[i] - lastPosition >= mid) {
//                 count++;
//                 lastPosition = position[i];
//             }

//             if (count >= m) return true;
//         }

//         return false;
//     }

//     let l = 1;
//     let r = position[position.length - 1] - position[0];

//     while (l < r) {
//         let mid = Math.ceil((l + r) / 2);

//         if (canPlace(mid)) {
//             l = mid;
//         } else {
//             r = mid - 1;
//         }
//     }

//     return l;
// }


// console.log(aggressiveCows([1, 2, 4, 8, 9], 3));
// 3
// 12. Allocate Books / Painter Partition
// 🧠 Intuition

// Minimize maximum pages


// function canAllocate(arr, m, maxPages) {
//     let students = 1;
//     let pages = 0;

//     for (let i = 0; i < arr.length; i++) {

//         if (pages + arr[i] <= maxPages) {
//             pages += arr[i];
//         } else {
//             students++;
//             pages = arr[i];
//         }
//     }

//     return students <= m;
// }

// function allocateBooks(arr, m) {

//     if (m > arr.length) return -1;

//     let l = Math.max(...arr); //min required
//     let r = arr.reduce((sum, pages) => sum + pages, 0); //max

//     while (l < r) {
//         let mid = Math.floor((l + r) / 2);

//         if (canAllocate(arr, m, mid)) {
//             r = mid;       // Try smaller maximum
//         } else {
//             l = mid + 1;   // Need larger maximum
//         }
//     }

//     return l;
// }

// Output: 3

// console.log(allocateBooks([10, 20, 30, 40], 2));
// 60

// For time = [1,2,3] and totalTrips = 5, at time 3 the buses complete 3/1 = 3, 3/2 = 1, 
// and 3/3 = 1 whole trips, totaling 5. At time 2 they can complete only 3, so the minimum feasible time is 3.
// function minimumTime(time, totalTrips) {
//     let l = 1;
//     let r = Math.min(...time) * totalTrips;

//     while (l < r) {
//         let mid = Math.floor((l + r) / 2);

//         let trips = 0;

//         for (let t of time) {
//             trips += Math.floor(mid / t);

//             // No need to count further
//             if (trips >= totalTrips) break;
//         }

//         if (trips >= totalTrips) {
//             r = mid;       // Possible: try less time
//         } else {
//             l = mid + 1;   // Not possible: need more time
//         }
//     }

//     return l;
// }
// #	Problem	What are we finding?	Pattern
// 1	Koko Eating Bananas	Minimum eating speed	Minimum eating speed "First TRUE  F F F T T T
// 2	Allocate Books	Minimum maximum pages	Minimum maximum pages "First TRUE F F F T T T
// 3	Capacity to Ship Packages	Minimum ship capacity Minimum ship capacit	"First TRUE  F F F T T T
// 4	Minimum Days to Make Bouquets	Minimum days Minimum days	"First TRUE F F F T T T
// 5	Minimum Time to Complete Trips	Minimum time 	Minimum time	"First TRUE F F F T T T
// 6	Aggressive Cows	Maximum minimum distance	 Maximum minimum distance "Last TRUE T T T F F F
// A shortcut for finding boundaries
// Remember these rules:
// If mid represents...	Common l	Common r
// Speed	                1	Maximum pile / required upper bound
// Capacity             	Maximum item	  Sum of all items
// Maximum allowed sum	        Maximum element	  Sum of all elements
// Distance	                    1	Maximum position - minimum position
// Divisor	                       1	Maximum element
// Days	                          Minimum day	Maximum day
// Time	1	                     Fastest time × required trips
// Square root	                            0	x
//console.log(minimumTime([1, 2, 3], 5));
// ⚡ Golden Rule

// 👉 If can(mid) is TRUE
// → move LEFT (minimize)

// 👉 If FALSE
// → move RIGHT (maximize)

// minimum possible
// minimum days
// minimum speed
// minimum capacity
// minimum pages
// let ans = -1;

// while(low <= high){

//     let mid = low + Math.floor((high-low)/2);

//     if(isPossible(mid)){

//         ans = mid;

//         high = mid - 1; // go left

//     }else{

//         low = mid + 1;
//     }
// }
// minimum possible
// minimum days
// minimum speed
// minimum capacity
// minimum pages
// let ans = -1;

// while(low <= high){

//     let mid = low + Math.floor((high-low)/2);

//     if(isPossible(mid)){

//         ans = mid;

//         low = mid + 1; // go right

//     }else{

//         high = mid - 1;
//     }
// }

// minimum possible
// minimum days
// minimum speed
// minimum capacity
// minimum pages

// Think:

// Find FIRST TRUE

// Use:

// if(possible)
//     high = mid - 1;


// Binary search on matrix 
// Pattern 2: Row and Column Sorted

// Problem:

// 1   4   7   11
// 2   5   8   12
// 3   6   9   16
// 10 13 14 17
// function searchMatrix(matrix, target){

//     let rows = matrix.length;
//     let cols = matrix[0].length;

//     let row = 0;
//     let col = cols - 1;

//     while(row < rows && col >= 0){

//         if(matrix[row][col] === target){
//             return true;
//         }

//         if(matrix[row][col] > target){
//             col--;
//         }else{
//             row++;
//         }
//     }

//     return false;
// }

// var searchRange = function(nums, target) {
//     return [findFirstPosition(nums, target), findLastPosition(nums, target)];
// };

// function findFirstPosition(nums, target) {
//     let low = 0;
//     let high = nums.length - 1;
//     let firstPosition = -1;

//     while (low <= high) {
//         let mid = Math.floor(low + (high - low) / 2);

//         if (nums[mid] === target) {
//             firstPosition = mid; // Record the index
//             high = mid - 1;      // Keep searching to the left for the *first* position
//         } else if (nums[mid] < target) {
//             low = mid + 1;       // Target is in the right half
//         } else {
//             high = mid - 1;      // Target is in the left half
//         }
//     }
//     return firstPosition;
// }

// function findLastPosition(nums, target) {
//     let low = 0;
//     let high = nums.length - 1;
//     let lastPosition = -1;

//     while (low <= high) {
//         let mid = Math.floor(low + (high - low) / 2);

//         if (nums[mid] === target) {
//             lastPosition = mid;  // Record the index
//             low = mid + 1;       // Keep searching to the right for the *last* position
//         } else if (nums[mid] < target) {
//             low = mid + 1;       // Target is in the right half
//         } else {
//             high = mid - 1;      // Target is in the left half
//         }
//     }
//     return lastPosition;
// }

// Pattern 1 All elements are sorted
// function searchMatrix(matrix, target) {

//     let rows = matrix.length;
//     let cols = matrix[0].length;

//     let low = 0;
//     let high = rows * cols - 1;

//     while(low <= high){

//         let mid = low + Math.floor((high-low)/2);

//         let row = Math.floor(mid / cols);
//         let col = mid % cols;

//         let value = matrix[row][col];

//         if(value === target) return true;

//         if(value < target){
//             low = mid + 1;
//         }else{
//             high = mid - 1;
//         }
//     }

//     return false;
// }
// 2. Row With Maximum Ones

// Matrix:

// 0 0 1 1
// 0 1 1 1
// 0 0 0 1
// function lowerBound(arr, target) {

//     let low = 0;
//     let high = arr.length - 1;

//     let ans = arr.length;

//     while (low <= high) {

//         let mid = low + Math.floor((high - low) / 2);

//         if (arr[mid] >= target) {
//             ans = mid;
//             high = mid - 1;
//         } else {
//             low = mid + 1;
//         }
//     }

//     return ans;
// }

// function rowWithMax1s(matrix) {

//     let rows = matrix.length;
//     let cols = matrix[0].length;

//     let maxOnes = 0;
//     let answerRow = -1;

//     for (let r = 0; r < rows; r++) {

//         let firstOne =
//             lowerBound(matrix[r], 1);

//         let ones =
//             cols - firstOne;

//         if (ones > maxOnes) {
//             maxOnes = ones;
//             answerRow = r;
//         }
//     }

//     return answerRow;
// }

//count neagtives

// function countNegatives(grid) {

//     let rows = grid.length;
//     let cols = grid[0].length;

//     let row = rows - 1;
//     let col = 0;

//     let count = 0;

//     while (row >= 0 && col < cols) {

//         if (grid[row][col] < 0) {

//             count += cols - col;

//             row--;

//         } else {

//             col++;
//         }
//     }

//     return count;
// }


// var countNodes = function(root) {

//     if (!root) return 0;

//     function leftHeight(node) {
//         let height = 0;

//         while (node) {
//             height++;
//             node = node.left;
//         }

//         return height;
//     }

//     function rightHeight(node) {
//         let height = 0;

//         while (node) {
//             height++;
//             node = node.right;
//         }

//         return height;
//     }

//     let lh = leftHeight(root);
//     let rh = rightHeight(root);

//     // Perfect binary tree
//     if (lh === rh) {
//         return Math.pow(2, lh) - 1;
//     }

//     return 1 + countNodes(root.left) + countNodes(root.right);
// };