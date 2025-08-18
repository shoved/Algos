# Bubble Sort

## Overview
Bubble Sort is one of the simplest sorting algorithms to understand and implement. It works by repeatedly stepping through the list, comparing adjacent elements, and swapping them if they are in the wrong order. The pass through the list is repeated until the list is sorted.

## How It Works
1. Compare adjacent elements in the array
2. If the first element is greater than the second (for ascending order), swap them
3. Continue this process for each pair of adjacent elements
4. After one complete pass, the largest element "bubbles up" to the end
5. Repeat the process for the remaining unsorted portion of the array
6. Continue until no swaps are needed

## Algorithm Steps
```
for i = 0 to n-1:
    for j = 0 to n-i-2:
        if arr[j] > arr[j+1]:
            swap(arr[j], arr[j+1])
```

## Time Complexity
- **Best Case**: O(n) - when the array is already sorted (with optimization)
- **Average Case**: O(n²)
- **Worst Case**: O(n²) - when the array is sorted in reverse order

## Space Complexity
- **O(1)** - only a constant amount of additional memory space is needed

## Advantages
- Simple implementation
- No additional memory space needed (in-place sorting)
- Stable sorting algorithm (maintains relative order of equal elements)
- Can detect if the list is already sorted

## Disadvantages
- Inefficient for large datasets due to O(n²) time complexity
- More swaps compared to other algorithms like selection sort

## When to Use
- Educational purposes to understand sorting concepts
- Small datasets where simplicity is more important than efficiency
- When you need a stable, in-place sorting algorithm and performance isn't critical

## Optimization
The algorithm can be optimized by adding a flag to detect if any swaps were made during a pass. If no swaps occur, the array is already sorted and the algorithm can terminate early.