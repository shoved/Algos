/**
 * Bubble Sort Algorithm Implementation in TypeScript
 * 
 * This module provides bubble sort implementations with proper type safety
 * and comprehensive documentation.
 */

/**
 * Optimized bubble sort implementation with early termination.
 * Uses a flag to detect when no swaps occur, indicating the array is sorted.
 * 
 * @param arr Array of numbers to sort (modified in-place)
 * @returns The sorted array
 * 
 * Time Complexity: O(n²) worst/average case, O(n) best case
 * Space Complexity: O(1)
 */
export function bubbleSort(arr: number[]): number[] {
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
 * @param arr Array of numbers to sort (modified in-place)
 * @returns The sorted array
 * 
 * Time Complexity: O(n²) for all cases
 * Space Complexity: O(1)
 */
export function bubbleSortBasic(arr: number[]): number[] {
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
 * Generic bubble sort that works with any comparable type.
 * 
 * @param arr Array of comparable elements to sort
 * @param compareFn Optional comparison function (defaults to ascending order)
 * @returns The sorted array
 * 
 * Time Complexity: O(n²) worst/average case, O(n) best case
 * Space Complexity: O(1)
 */
export function bubbleSortGeneric<T>(
    arr: T[], 
    compareFn: (a: T, b: T) => number = (a, b) => (a as any) - (b as any)
): T[] {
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
 * Utility function to create a deep copy of an array.
 * 
 * @param arr Original array
 * @returns Copy of the array
 */
export function copyArray<T>(arr: T[]): T[] {
    return [...arr];
}

/**
 * Utility function to print array contents in a formatted way.
 * 
 * @param arr Array to print
 * @returns Formatted string representation
 */
export function formatArray<T>(arr: T[]): string {
    return `[${arr.join(', ')}]`;
}

/**
 * Interface for test case structure
 */
interface TestCase {
    name: string;
    input: number[];
}

/**
 * Demonstrates bubble sort with various test cases.
 */
function demonstrateBubbleSort(): void {
    const testCases: TestCase[] = [
        { name: "Random array", input: [64, 34, 25, 12, 22, 11, 90] },
        { name: "Small array", input: [5, 2, 8, 1, 9] },
        { name: "Single element", input: [1] },
        { name: "Empty array", input: [] },
        { name: "Duplicate elements", input: [3, 3, 3, 3] },
        { name: "Reverse sorted", input: [5, 4, 3, 2, 1] }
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
}

// Run demonstration if this file is executed directly
if (typeof require !== 'undefined' && require.main === module) {
    demonstrateBubbleSort();
}
