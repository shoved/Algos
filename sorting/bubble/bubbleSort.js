/**
 * Bubble Sort Algorithm Implementation in JavaScript
 * 
 * This module provides bubble sort implementations with comprehensive
 * documentation and examples.
 */

/**
 * Optimized bubble sort implementation with early termination.
 * Uses a flag to detect when no swaps occur, indicating the array is sorted.
 * 
 * @param {number[]} arr Array of numbers to sort (modified in-place)
 * @returns {number[]} The sorted array
 * 
 * Time Complexity: O(n²) worst/average case, O(n) best case
 * Space Complexity: O(1)
 */
function bubbleSort(arr) {
    const n = arr.length;
    
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;
            }
        }
        
        if (!swapped) {
            break;
        }
    }
    
    return arr;
}

/**
 * Basic bubble sort implementation without optimization.
 * 
 * @param {number[]} arr Array of numbers to sort (modified in-place)
 * @returns {number[]} The sorted array
 * 
 * Time Complexity: O(n²) for all cases
 * Space Complexity: O(1)
 */
function bubbleSortBasic(arr) {
    const n = arr.length;
    
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
            }
        }
    }
    
    return arr;
}

/**
 * Generic bubble sort that works with custom comparison functions.
 * 
 * @param {Array} arr Array of elements to sort
 * @param {Function} [compareFn] Optional comparison function (defaults to ascending numeric sort)
 * @returns {Array} The sorted array
 * 
 * Time Complexity: O(n²) worst/average case, O(n) best case
 * Space Complexity: O(1)
 */
function bubbleSortGeneric(arr, compareFn = (a, b) => a - b) {
    const n = arr.length;
    
    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        
        for (let j = 0; j < n - i - 1; j++) {
            if (compareFn(arr[j], arr[j + 1]) > 0) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swapped = true;
            }
        }
        
        if (!swapped) {
            break;
        }
    }
    
    return arr;
}

/**
 * Utility function to create a shallow copy of an array.
 * 
 * @param {Array} arr Original array
 * @returns {Array} Copy of the array
 */
function copyArray(arr) {
    return [...arr];
}

/**
 * Utility function to format array contents for display.
 * 
 * @param {Array} arr Array to format
 * @returns {string} Formatted string representation
 */
function formatArray(arr) {
    return `[${arr.join(', ')}]`;
}

/**
 * Demonstrates bubble sort with various test cases.
 */
function demonstrateBubbleSort() {
    const testCases = [
        { name: "Random array", input: [64, 34, 25, 12, 22, 11, 90] },
        { name: "Small array", input: [5, 2, 8, 1, 9] },
        { name: "Single element", input: [1] },
        { name: "Empty array", input: [] },
        { name: "Duplicate elements", input: [3, 3, 3, 3] },
        { name: "Reverse sorted", input: [5, 4, 3, 2, 1] },
        { name: "Already sorted", input: [1, 2, 3, 4, 5] }
    ];
    
    console.log("Bubble Sort Examples:");
    console.log("=".repeat(50));
    
    testCases.forEach((testCase, index) => {
        const original = copyArray(testCase.input);
        const sorted = bubbleSort(copyArray(testCase.input));
        
        console.log(`Test ${index + 1}: ${testCase.name}`);
        console.log(`Original: ${formatArray(original)}`);
        console.log(`Sorted:   ${formatArray(sorted)}`);
        console.log();
    });
    
    // Demonstrate generic sorting with strings
    console.log("Generic Bubble Sort - String Example:");
    console.log("=".repeat(40));
    const words = ["banana", "apple", "cherry", "date"];
    const originalWords = copyArray(words);
    const sortedWords = bubbleSortGeneric(words, (a, b) => a.localeCompare(b));
    
    console.log(`Original: ${formatArray(originalWords)}`);
    console.log(`Sorted:   ${formatArray(sortedWords)}`);
    console.log();
    
    // Demonstrate reverse sorting
    console.log("Reverse Order Example:");
    console.log("=".repeat(25));
    const numbers = [3, 1, 4, 1, 5, 9, 2, 6];
    const originalNumbers = copyArray(numbers);
    const reverseSorted = bubbleSortGeneric(copyArray(numbers), (a, b) => b - a);
    
    console.log(`Original: ${formatArray(originalNumbers)}`);
    console.log(`Reverse:  ${formatArray(reverseSorted)}`);
}

// Export functions for use in other modules (Node.js)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        bubbleSort,
        bubbleSortBasic,
        bubbleSortGeneric,
        copyArray,
        formatArray,
        demonstrateBubbleSort
    };
}

// Run demonstration if this file is executed directly
if (typeof require !== 'undefined' && require.main === module) {
    demonstrateBubbleSort();
}