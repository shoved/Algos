#include <iostream>
#include <vector>

/**
 * Optimized bubble sort implementation with early termination.
 * 
 * @param arr Vector of integers to sort (modified in-place)
 * 
 * Time Complexity: O(n²) worst/average case, O(n) best case
 * Space Complexity: O(1)
 */
void bubbleSort(std::vector<int>& arr) {
    int n = arr.size();
    
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                std::swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        
        if (!swapped) {
            break;
        }
    }
}

/**
 * Basic bubble sort implementation without optimization.
 * 
 * @param arr Vector of integers to sort (modified in-place)
 * 
 * Time Complexity: O(n²) for all cases
 * Space Complexity: O(1)
 */
void bubbleSortBasic(std::vector<int>& arr) {
    int n = arr.size();
    
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                std::swap(arr[j], arr[j + 1]);
            }
        }
    }
}

/**
 * Utility function to print vector contents in a formatted way.
 * 
 * @param arr Constant reference to vector to print
 */
void printArray(const std::vector<int>& arr) {
    std::cout << "[";
    int n = arr.size();
    for (int i = 0; i < n; i++) {
        std::cout << arr[i];
        if (i < n - 1) {
            std::cout << ", ";
        }
    }
    std::cout << "]";
}

/**
 * Main function demonstrating bubble sort with various test cases.
 * 
 * @return Exit status code
 */
int main() {
    std::vector<std::vector<int>> testArrays = {
        {64, 34, 25, 12, 22, 11, 90},
        {5, 2, 8, 1, 9},
        {1},
        {},
        {3, 3, 3, 3},
        {5, 4, 3, 2, 1}
    };
    
    std::cout << "Bubble Sort Examples:" << std::endl;
    std::cout << std::string(50, '=') << std::endl;
    
    int numTests = testArrays.size();
    for (int i = 0; i < numTests; i++) {
        std::vector<int> original = testArrays[i];
        std::vector<int> sorted = testArrays[i];
        
        bubbleSort(sorted);
        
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
