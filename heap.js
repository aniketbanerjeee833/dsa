


// How an Array Maps to a Tree

// For any element at index i:
// • Parent index: Math.floor((i - 1) / 2)
// • Left child index: 2 * i + 1
// • Right child index: 2 * i + 2

// 1. enqueue Trace (Adding Elements)

// Start with an empty array arr = [].
// 1. enqueue(10)
// 	• Push to end: [10] (index 0, no parent).
// 2. enqueue(5)
// 	• Push to end (index 1): [10, 5]
// 	• Compare index 1 (5) with its parent at index 0 (10).
// 	• 5 < 10 → Swap!
// 	• Array becomes: [5, 10]
// 3. enqueue(8)
// 	• Push to end (index 2): [5, 10, 8]
// 	• Compare index 2 (8) with its parent at index 0 (5).
// 	• 8 > 5 → Stop (already valid).
// 	• Array stays: [5, 10, 8]
// 4. enqueue(2)
// 	• Push to end (index 3): [5, 10, 8, 2]
// 	• Compare index 3 (2) with parent at index 1 (10) → 2 < 10, Swap: [5, 2, 8, 10]
// 	• Compare index 1 (2) with parent at index 0 (5) → 2 < 5, Swap: [2, 5, 8, 10]
// Notice how 2 arrived last, yet sits at index 0.

// 2. dequeue Trace (Removing the Minimum)

// Start with arr = [2, 5, 8, 10].
// 1. Save index 0 (2) to return it at the end.
// 2. Pop the last element (10) and place it at index 0:
// 	• Array becomes: [10, 5, 8] (We never use arr.shift() because shifting every element left would take O(N) time).
// 3. bubbleDown from index 0 (10):
// 	• Look at children of index 0: left child is index 1 (5), right child is index 2 (8).
// 	• Smaller child is 5 (at index 1).
// 	• Since 10 > 5 → Swap index 0 and index 1:
// 	• Array becomes: [5, 10, 8]
// 4. Return 2.
// Pattern 1: Keep Top K

// Example:

// Kth Largest
// Top K Frequent
// K Closest Points

// Template:

// for (let item of items) {

//     pq.enqueue(item);

//     if (pq.size() > k) {
//         pq.dequeue();
//     }
// }

// Why?

// Keep only K candidates.
// Throw away the worst one.
// Pattern 2: Repeatedly Take Best

// Example:

// Maximum Chocolates
// Last Stone Weight
// Connect Ropes

// Template:

// while (pq.size() > 1) {

//     let a = pq.dequeue().element;
//     let b = pq.dequeue().element;

//     // process

//     pq.enqueue(newValue);
// }

// Why?

// Need best element again and again.
// Pattern 3: Merge K Sorted Lists

// Template:

// push first node of every list

// while (pq.size()) {

//     let node = pq.dequeue().element;

//     if (node.next) {
//         pq.enqueue(node.next);
//     }
// }

// Why?

// Whenever I remove one element,
// I expose another candidate.
// Pattern 4: Meeting Rooms

// Template:

// for (meeting of meetings) {

//     if (
//         start >= pq.front().element
//     ) {
//         pq.dequeue();
//     }

//     pq.enqueue(end);
// }

// Why?

// If earliest room became free,
// remove it and reuse.
// const { MinPriorityQueue } = require("@datastructures-js/priority-queue");

// function findKthLargest(nums, k) {
//     const pq = new MinPriorityQueue();

//     for (let num of nums) {
//         pq.enqueue(num);

//         if (pq.size() > k) {
//             pq.dequeue();
//         }
//     }

//     return pq.front().element;
// }



// function minCost(ropes) {

//   const pq = new MinPriorityQueue();

//   for (let rope of ropes) {
//     pq.enqueue(rope);
//   }

//   let totalCost = 0;

//   while (pq.size() > 1) {

//     let first = pq.dequeue().element;
//     let second = pq.dequeue().element;

//     let cost = first + second;

//     totalCost += cost;

//     pq.enqueue(cost);
//   }

//   return totalCost;
// }

// console.log(minCost([4, 3, 2, 6]));



// function topKFrequent(nums, k) {
//     const freq = new Map();

//     for (const num of nums) {
//         freq.set(num, (freq.get(num) || 0) + 1);
//     }

//     const pq = new MinPriorityQueue({
//         priority: (item) => item.freq
//     });

//     for (const [num, count] of freq) {

//         pq.enqueue({
//             num,
//             freq: count
//         });

//         if (pq.size() > k) {
//             pq.dequeue();
//         }
//     }

//     const result = [];

//     while (pq.size()) {
//         result.push(pq.dequeue().element.num);
//     }

//     return result;
// }



// function minMeetingRooms(intervals) {

//     intervals.sort(
//         (a,b) => a[0] - b[0]
//     );

//     const pq = new MinPriorityQueue();

//     pq.enqueue(intervals[0][1]);

//     for (let i = 1; i < intervals.length; i++) {

//         const [start,end] = intervals[i];

//         if (
//             start >=
//             pq.front().element
//         ) {
//             pq.dequeue();
//         }

//         pq.enqueue(end);
//     }

//     return pq.size();
// }

// function kClosest(points, k) {

//     const pq = new MaxPriorityQueue({
//         priority: item => item.dist
//     });

//     for (const point of points) {

//         const [x, y] = point;

//         const dist = x*x + y*y;

//         pq.enqueue({
//             point,
//             dist
//         });

//         if (pq.size() > k) {
//             pq.dequeue();
//         }
//     }

//     const result = [];

//     while (pq.size()) {
//         result.push(
//             pq.dequeue().element.point
//         );
//     }

//     return result;
// }



// function rearrangeArray(nums) {
//     const freq = new Map();

//     // Count frequencies
//     for (const num of nums) {
//         freq.set(num, (freq.get(num) || 0) + 1);
//     }

//     // Max Heap based on frequency
//     const pq = new MaxPriorityQueue({
//         priority: item => item.freq
//     });

//     for (const [num, count] of freq) {
//         pq.enqueue({
//             num,
//             freq: count
//         });
//     }

//     const result = [];

//     let prev = null;

//     while (!pq.isEmpty()) {

//         const current = pq.dequeue().element;

//         result.push(current.num);

//         current.freq--;

//         // Push previous back if it still has frequency left
//         if (prev && prev.freq > 0) {
//             pq.enqueue(prev);
//         }

//         prev = current;
//     }

//     // Not possible to rearrange
//     if (result.length !== nums.length) {
//         return [];
//     }

//     return result;
// }

// class MaxHeap {
//   constructor() {
//     this.heap = [];
//   }

//   push(val) {
//     this.heap.push(val);
//     this.bubbleUp(this.heap.length - 1);
//   }

//   pop() {
//     if (this.heap.length === 0) return null;
//     if (this.heap.length === 1) return this.heap.pop();
//     const min = this.heap[0];
//     this.heap[0] = this.heap.pop();
//     this.bubbleDown(0);
//     return min;
//   }

//   size() {
//     return this.heap.length;
//   }

//   bubbleUp(index) {
//     while (index > 0) {
//       let parentIndex = Math.floor((index - 1) / 2);
//       if (this.heap[parentIndex].sum <= this.heap[index].sum) break;
//       [this.heap[parentIndex], this.heap[index]] = [this.heap[index], this.heap[parentIndex]];
//       index = parentIndex;
//     }
//   }

//   bubbleDown(index) {
//     let length = this.heap.length;
//     while (2 * index + 1 < length) {
//       let left = 2 * index + 1;
//       let right = 2 * index + 2;
//       let smallest = left;

//       if (right < length && this.heap[right].sum < this.heap[left].sum) {
//         smallest = right;
//       }

//       if (this.heap[index].sum <= this.heap[smallest].sum) break;
//       [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];
//       index = smallest;
//     }
//   }
// }

// function findKSmallestElements(root, k) {
//  let pq= new MaxHeap()
//      const freq = new Map();

//     for (const num of nums) {
//         freq.set(num, (freq.get(num) || 0) + 1);
//     }
//         for (const [num, count] of freq) {

//         pq.enqueue({
//             num,
//             freq: count
//         });

    
//     }
//         const result = [];

//     while (pq.size()) {
//         result.push(pq.dequeue().element.num);
//     }

//     return result;

// }
// Problem	Data structure
// K largest elements	Min Heap
// K smallest elements	Max Heap
// Top K frequent elements	Min Heap
// Kth largest element	Min Heap
// Dijkstra's algorithm	Min Priority Queue
// Task scheduling	Priority Queue
// Merge K sorted lists	Min Heap