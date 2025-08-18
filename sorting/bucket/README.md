# Bucket Sort

## Overview
Bucket Sort is a distribution-based sorting algorithm that works by distributing elements into several buckets, sorting each bucket individually, and then concatenating the sorted buckets. It's particularly efficient when the input is uniformly distributed over a range.

## How It Works
1. **Create buckets**: Create an array of empty buckets (usually lists or arrays)
2. **Distribute elements**: Scatter elements from the input array into the buckets based on a mapping function
3. **Sort individual buckets**: Sort each non-empty bucket individually (often using insertion sort or recursively using bucket sort)
4. **Concatenate**: Gather elements from all buckets in order to get the final sorted array

## Algorithm Steps
```
1. Create n empty buckets
2. For each element in input array:
   - Calculate bucket index using: floor(n * (element - min) / (max - min + 1))
   - Add element to the corresponding bucket
3. Sort each individual bucket (using insertion sort or another algorithm)
4. Concatenate all buckets in order to produce the final sorted array
```

## Time Complexity
- **Best Case**: O(n + k) - when elements are uniformly distributed
- **Average Case**: O(n + k) - where k is the number of buckets
- **Worst Case**: O(n²) - when all elements fall into a single bucket

## Space Complexity
- **O(n + k)** - where n is the number of elements and k is the number of buckets

## Advantages
- Very efficient when input is uniformly distributed
- Stable sorting algorithm (maintains relative order of equal elements)
- Can be parallelized easily
- Works well for floating-point numbers
- Linear time complexity in the average case

## Disadvantages
- Performance degrades when input is not uniformly distributed
- Requires knowledge of the input range
- Uses extra memory for buckets
- Not suitable for sorting arbitrary data without a good hash function

## When to Use
- When input is uniformly distributed over a known range
- Sorting floating-point numbers between 0 and 1
- When you need a stable sort and have extra memory available
- As a subroutine in radix sort
- When the range of input is not significantly larger than the number of elements

## Variations
- **Generic Bucket Sort**: Works with any comparable data type using custom bucket functions
- **Uniform Bucket Sort**: Assumes uniform distribution for optimal performance
- **Adaptive Bucket Sort**: Dynamically adjusts bucket sizes based on input distribution

## Comparison with Other Algorithms
- **vs. Quick Sort**: Bucket sort can be faster for uniformly distributed data
- **vs. Merge Sort**: Similar stability but bucket sort uses more memory
- **vs. Radix Sort**: Radix sort is better for integers, bucket sort for floats
- **vs. Counting Sort**: Bucket sort works with a larger range of values