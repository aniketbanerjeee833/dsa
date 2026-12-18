// var removeKdigits = function(num, k) {
//     const stack = [];
    
//     for (let i = 0; i < num.length; i++) {
//         const currentDigit = num[i];
        
//         // "Not take" (remove) the previous digit if it's larger than the current one
//         while (k > 0 && stack.length > 0 && stack[stack.length - 1] > currentDigit) {
//             stack.pop();
//             k--;
//         }
        
//         // "Take" (keep) the current digit
//         stack.push(currentDigit);
//     }
    
//     // If we still need to remove digits, remove them from the end (the largest remaining)
//     while (k > 0) {
//         stack.pop();
//         k--;
//     }
    
//     // Construct the string and remove leading zeros
//     let result = stack.join('');
//     while (result.startsWith('0')) {
//         result = result.slice(1);
//     }
    
//     // If the string is empty, the answer is "0"
//     return result === '' ? '0' : result;
// };
// 5. Remember this pattern
// Problem	Stack requirement
// Sum of Subarray Minimums	PSE + NSE
// Sum of Subarray Maximums	Previous greater + Next greater
// Sum of Subarray Ranges	Maximum contribution - Minimum contribution
// Largest Rectangle in Histogram	Previous smaller + Next smaller