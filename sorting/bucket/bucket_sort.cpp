#include <iostream>
#include <vector>
#include <algorithm>
#include <iomanip>

/**
 * Bucket sort implementation for floating-point numbers in range [0, 1).
 * 
 * @param arr Vector of floating-point numbers to sort (modified in-place)
 * @param bucketCount Number of buckets to use (default: array size)
 * 
 * Time Complexity: O(n + k) average case, O(n²) worst case
 * Space Complexity: O(n + k) where k is the number of buckets
 */
void bucketSort(std::vector<double>& arr, int bucketCount = -1) {
    if (arr.empty()) return;
    
    int n = arr.size();
    if (bucketCount == -1) bucketCount = n;
    
    // Create empty buckets
    std::vector<std::vector<double>> buckets(bucketCount);
    
    // Distribute elements into buckets
    for (double num : arr) {
        int bucketIndex = static_cast<int>(bucketCount * num);
        if (bucketIndex == bucketCount) bucketIndex--; // Handle edge case for 1.0
        buckets[bucketIndex].push_back(num);
    }
    
    // Sort individual buckets and concatenate
    arr.clear();
    for (auto& bucket : buckets) {
        if (!bucket.empty()) {
            std::sort(bucket.begin(), bucket.end());
            arr.insert(arr.end(), bucket.begin(), bucket.end());
        }
    }
}

/**
 * Generic bucket sort for integers within a specified range.
 * 
 * @param arr Vector of integers to sort (modified in-place)
 * @param minVal Minimum value in the array
 * @param maxVal Maximum value in the array
 * @param bucketCount Number of buckets to use (default: array size)
 * 
 * Time Complexity: O(n + k) average case, O(n²) worst case
 * Space Complexity: O(n + k) where k is the number of buckets
 */
void bucketSortInt(std::vector<int>& arr, int minVal, int maxVal, int bucketCount = -1) {
    if (arr.empty()) return;
    
    int n = arr.size();
    if (bucketCount == -1) bucketCount = n;
    
    // Create empty buckets
    std::vector<std::vector<int>> buckets(bucketCount);
    
    // Distribute elements into buckets
    for (int num : arr) {
        int bucketIndex = (bucketCount - 1) * (num - minVal) / (maxVal - minVal);
        buckets[bucketIndex].push_back(num);
    }
    
    // Sort individual buckets and concatenate
    arr.clear();
    for (auto& bucket : buckets) {
        if (!bucket.empty()) {
            std::sort(bucket.begin(), bucket.end());
            arr.insert(arr.end(), bucket.begin(), bucket.end());
        }
    }
}

/**
 * Utility function to print vector contents in a formatted way.
 * 
 * @tparam T Type of elements in the vector
 * @param arr Constant reference to vector to print
 * @param precision Number of decimal places for floating-point numbers
 */
template<typename T>
void printArray(const std::vector<T>& arr, int precision = 2) {
    std::cout << "[";
    for (int i = 0; i < arr.size(); i++) {
        if constexpr (std::is_floating_point_v<T>) {
            std::cout << std::fixed << std::setprecision(precision) << arr[i];
        } else {
            std::cout << arr[i];
        }
        if (i < arr.size() - 1) {
            std::cout << ", ";
        }
    }
    std::cout << "]";
}

/**
 * Finds minimum and maximum values in an integer array.
 * 
 * @param arr Vector to find min/max in
 * @return Pair containing (min, max) values
 */
std::pair<int, int> findMinMax(const std::vector<int>& arr) {
    if (arr.empty()) return {0, 0};
    
    int minVal = arr[0], maxVal = arr[0];
    for (int num : arr) {
        minVal = std::min(minVal, num);
        maxVal = std::max(maxVal, num);
    }
    return {minVal, maxVal};
}

/**
 * Main function demonstrating bucket sort with various test cases.
 * 
 * @return Exit status code
 */
int main() {
    std::cout << "Bucket Sort Examples:" << std::endl;
    std::cout << std::string(50, '=') << std::endl;
    
    // Test with floating-point numbers [0, 1)
    std::vector<std::vector<double>> floatTests = {
        {0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12, 0.23, 0.68},
        {0.5, 0.3, 0.8, 0.1, 0.9, 0.2, 0.7, 0.4, 0.6},
        {0.1},
        {},
        {0.5, 0.5, 0.5}
    };
    
    std::cout << "Floating-Point Tests:" << std::endl;
    std::cout << std::string(25, '-') << std::endl;
    
    int numFloatTests = floatTests.size();
    for (int i = 0; i < numFloatTests; i++) {
        std::vector<double> original = floatTests[i];
        std::vector<double> sorted = floatTests[i];
        
        bucketSort(sorted);
        
        std::cout << "Test " << (i + 1) << ":" << std::endl;
        std::cout << "Original: ";
        printArray(original);
        std::cout << std::endl;
        std::cout << "Sorted:   ";
        printArray(sorted);
        std::cout << std::endl << std::endl;
    }
    
    // Test with integers
    std::vector<std::vector<int>> intTests = {
        {29, 25, 3, 49, 9, 37, 21, 43},
        {5, 2, 8, 1, 9, 3, 7, 4, 6},
        {100, 200, 300, 150, 250},
        {1},
        {}
    };
    
    std::cout << "Integer Tests:" << std::endl;
    std::cout << std::string(15, '-') << std::endl;
    
    int numIntTests = intTests.size();
    for (int i = 0; i < numIntTests; i++) {
        std::vector<int> original = intTests[i];
        std::vector<int> sorted = intTests[i];
        
        if (!sorted.empty()) {
            auto [minVal, maxVal] = findMinMax(sorted);
            bucketSortInt(sorted, minVal, maxVal);
        }
        
        std::cout << "Test " << (i + 1) << ":" << std::endl;
        std::cout << "Original: ";
        printArray(original);
        std::cout << std::endl;
        std::cout << "Sorted:   ";
        printArray(sorted);
        std::cout << std::endl << std::endl;
    }
    
    return 0;
}
