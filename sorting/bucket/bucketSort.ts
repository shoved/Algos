/**
 * Bucket Sort Algorithm Implementation in TypeScript
 * 
 * This module provides type-safe bucket sort implementations with
 * comprehensive documentation and generic type support.
 */

/**
 * Bucket sort implementation for floating-point numbers in range [0, 1).
 * 
 * @param arr Array of floating-point numbers to sort
 * @param bucketCount Number of buckets to use (defaults to array length)
 * @returns New sorted array
 * 
 * Time Complexity: O(n + k) average case, O(n²) worst case
 * Space Complexity: O(n + k) where k is the number of buckets
 */
export function bucketSort(arr: number[], bucketCount?: number): number[] {
    if (arr.length === 0) return [...arr];
    
    const n = arr.length;
    const numBuckets = bucketCount ?? n;
    
    // Create empty buckets
    const buckets: number[][] = Array.from({ length: numBuckets }, () => []);
    
    // Distribute elements into buckets
    for (const num of arr) {
        let bucketIndex = Math.floor(numBuckets * num);
        if (bucketIndex === numBuckets) bucketIndex--; // Handle edge case for 1.0
        buckets[bucketIndex].push(num);
    }
    
    // Sort individual buckets and concatenate
    const sorted: number[] = [];
    for (const bucket of buckets) {
        if (bucket.length > 0) {
            bucket.sort((a, b) => a - b);
            sorted.push(...bucket);
        }
    }
    
    return sorted;
}

/**
 * Generic bucket sort for integers within a specified range.
 * 
 * @param arr Array of integers to sort
 * @param minVal Minimum value in the array (auto-detected if not provided)
 * @param maxVal Maximum value in the array (auto-detected if not provided)
 * @param bucketCount Number of buckets to use (defaults to array length)
 * @returns New sorted array
 * 
 * Time Complexity: O(n + k) average case, O(n²) worst case
 * Space Complexity: O(n + k) where k is the number of buckets
 */
export function bucketSortInt(
    arr: number[], 
    minVal?: number, 
    maxVal?: number, 
    bucketCount?: number
): number[] {
    if (arr.length === 0) return [...arr];
    
    const n = arr.length;
    const numBuckets = bucketCount ?? n;
    const min = minVal ?? Math.min(...arr);
    const max = maxVal ?? Math.max(...arr);
    
    // Handle case where all elements are the same
    if (min === max) return [...arr];
    
    // Create empty buckets
    const buckets: number[][] = Array.from({ length: numBuckets }, () => []);
    
    // Distribute elements into buckets
    const range = max - min;
    for (const num of arr) {
        const bucketIndex = Math.min(
            numBuckets - 1, 
            Math.floor((numBuckets * (num - min)) / (range + 1))
        );
        buckets[bucketIndex].push(num);
    }
    
    // Sort individual buckets and concatenate
    const sorted: number[] = [];
    for (const bucket of buckets) {
        if (bucket.length > 0) {
            bucket.sort((a, b) => a - b);
            sorted.push(...bucket);
        }
    }
    
    return sorted;
}

/**
 * Generic bucket sort that works with any comparable type.
 * 
 * @template T The type of elements in the array
 * @param arr Array of elements to sort
 * @param keyFunc Function to extract numeric key from elements
 * @param compareFunc Comparison function for sorting buckets
 * @param bucketCount Number of buckets to use (defaults to array length)
 * @returns New sorted array
 * 
 * Time Complexity: O(n + k) average case, O(n²) worst case
 * Space Complexity: O(n + k) where k is the number of buckets
 */
export function bucketSortGeneric<T>(
    arr: T[], 
    keyFunc: (item: T) => number,
    compareFunc: (a: T, b: T) => number = (a, b) => keyFunc(a) - keyFunc(b),
    bucketCount?: number
): T[] {
    if (arr.length === 0) return [...arr];
    
    const n = arr.length;
    const numBuckets = bucketCount ?? n;
    
    // Find min and max keys
    const keys = arr.map(keyFunc);
    const minKey = Math.min(...keys);
    const maxKey = Math.max(...keys);
    
    // Handle case where all keys are the same
    if (minKey === maxKey) return [...arr];
    
    // Create empty buckets
    const buckets: T[][] = Array.from({ length: numBuckets }, () => []);
    
    // Distribute elements into buckets
    const range = maxKey - minKey;
    for (const item of arr) {
        const keyVal = keyFunc(item);
        const bucketIndex = Math.min(
            numBuckets - 1,
            Math.floor((numBuckets * (keyVal - minKey)) / range)
        );
        buckets[bucketIndex].push(item);
    }
    
    // Sort individual buckets and concatenate
    const sorted: T[] = [];
    for (const bucket of buckets) {
        if (bucket.length > 0) {
            bucket.sort(compareFunc);
            sorted.push(...bucket);
        }
    }
    
    return sorted;
}

/**
 * Insertion sort implementation for small arrays.
 * 
 * @param arr Array to sort in-place
 */
export function insertionSort(arr: number[]): void {
    const n = arr.length;
    for (let i = 1; i < n; i++) {
        const key = arr[i];
        let j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key;
    }
}

/**
 * Bucket sort using insertion sort for individual buckets.
 * 
 * @param arr Array of floating-point numbers to sort
 * @param bucketCount Number of buckets to use (defaults to array length)
 * @returns New sorted array
 */
export function bucketSortWithInsertion(arr: number[], bucketCount?: number): number[] {
    if (arr.length === 0) return [...arr];
    
    const n = arr.length;
    const numBuckets = bucketCount ?? n;
    
    // Create empty buckets
    const buckets: number[][] = Array.from({ length: numBuckets }, () => []);
    
    // Distribute elements into buckets
    for (const num of arr) {
        let bucketIndex = Math.floor(numBuckets * num);
        if (bucketIndex === numBuckets) bucketIndex--;
        buckets[bucketIndex].push(num);
    }
    
    // Sort individual buckets using insertion sort and concatenate
    const sorted: number[] = [];
    for (const bucket of buckets) {
        if (bucket.length > 0) {
            insertionSort(bucket);
            sorted.push(...bucket);
        }
    }
    
    return sorted;
}

/**
 * Utility function to create a deep copy of an array.
 * 
 * @template T The type of elements in the array
 * @param arr Original array
 * @returns Copy of the array
 */
export function copyArray<T>(arr: T[]): T[] {
    return [...arr];
}

/**
 * Utility function to format array contents for display.
 * 
 * @param arr Array to format
 * @param precision Number of decimal places for numbers
 * @returns Formatted string representation
 */
export function formatArray(arr: (number | string)[], precision: number = 2): string {
    const formatted = arr.map(item => {
        if (typeof item === 'number' && !Number.isInteger(item)) {
            return item.toFixed(precision);
        }
        return item.toString();
    });
    return `[${formatted.join(', ')}]`;
}

/**
 * Interface for test case structure
 */
interface TestCase<T> {
    name: string;
    input: T[];
}

/**
 * Demonstrates bucket sort with various test cases.
 */
function demonstrateBucketSort(): void {
    console.log("Bucket Sort Examples:");
    console.log("=".repeat(50));
    
    // Test with floating-point numbers [0, 1)
    const floatTests: TestCase<number>[] = [
        { name: "Random floats", input: [0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12, 0.23, 0.68] },
        { name: "Ordered floats", input: [0.5, 0.3, 0.8, 0.1, 0.9, 0.2, 0.7, 0.4, 0.6] },
        { name: "Single element", input: [0.1] },
        { name: "Empty array", input: [] },
        { name: "Duplicate elements", input: [0.5, 0.5, 0.5] }
    ];
    
    console.log("Floating-Point Tests:");
    console.log("-".repeat(25));
    
    floatTests.forEach((test, index) => {
        const original = copyArray(test.input);
        const sorted = bucketSort(test.input);
        
        console.log(`Test ${index + 1}: ${test.name}`);
        console.log(`Original: ${formatArray(original)}`);
        console.log(`Sorted:   ${formatArray(sorted)}`);
        console.log();
    });
    
    // Test with integers
    const intTests: TestCase<number>[] = [
        { name: "Random integers", input: [29, 25, 3, 49, 9, 37, 21, 43] },
        { name: "Small range", input: [5, 2, 8, 1, 9, 3, 7, 4, 6] },
        { name: "Large numbers", input: [100, 200, 300, 150, 250] },
        { name: "Single element", input: [1] },
        { name: "Empty array", input: [] }
    ];
    
    console.log("Integer Tests:");
    console.log("-".repeat(15));
    
    intTests.forEach((test, index) => {
        const original = copyArray(test.input);
        const sorted = bucketSortInt(test.input);
        
        console.log(`Test ${index + 1}: ${test.name}`);
        console.log(`Original: ${formatArray(original, 0)}`);
        console.log(`Sorted:   ${formatArray(sorted, 0)}`);
        console.log();
    });
    
    // Test with strings (generic bucket sort)
    const stringTests: TestCase<string>[] = [
        { name: "Fruit names", input: ["banana", "apple", "cherry", "date", "elderberry"] },
        { name: "Animal names", input: ["zebra", "ant", "mouse", "elephant"] },
        { name: "Single word", input: ["hello"] },
        { name: "Empty array", input: [] }
    ];
    
    console.log("String Tests (Generic):");
    console.log("-".repeat(23));
    
    stringTests.forEach((test, index) => {
        const original = copyArray(test.input);
        // Use first character's ASCII value as key
        const sorted = bucketSortGeneric(
            test.input,
            (str: string) => str.length > 0 ? str.charCodeAt(0) : 0,
            (a: string, b: string) => a.localeCompare(b)
        );
        
        console.log(`Test ${index + 1}: ${test.name}`);
        console.log(`Original: ${JSON.stringify(original)}`);
        console.log(`Sorted:   ${JSON.stringify(sorted)}`);
        console.log();
    });
    
    // Demonstrate type safety with custom objects
    interface Person {
        name: string;
        age: number;
    }
    
    const people: Person[] = [
        { name: "Alice", age: 30 },
        { name: "Bob", age: 25 },
        { name: "Charlie", age: 35 },
        { name: "Diana", age: 28 }
    ];
    
    console.log("Custom Object Tests (Type-safe):");
    console.log("-".repeat(35));
    
    const originalPeople = copyArray(people);
    const sortedByAge = bucketSortGeneric(
        people,
        (person: Person) => person.age,
        (a: Person, b: Person) => a.age - b.age
    );
    
    console.log("Test: Sort people by age");
    console.log("Original:", JSON.stringify(originalPeople, null, 2));
    console.log("Sorted by age:", JSON.stringify(sortedByAge, null, 2));
}

// Run demonstration if this file is executed directly
if (typeof require !== 'undefined' && require.main === module) {
    demonstrateBucketSort();
}
