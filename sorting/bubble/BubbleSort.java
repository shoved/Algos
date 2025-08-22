/**
 * Bubble Sort Algorithm Implementation
 * 
 * This class demonstrates the bubble sort algorithm with both optimized
 * and basic implementations, along with test cases.
 * 
 * @author Algorithm Portfolio
 */
public class BubbleSort {
    
    /**
     * Optimized bubble sort implementation with early termination.
     * Uses a flag to detect when no swaps occur, indicating the array is sorted.
     * 
     * @param arr Array of integers to sort (modified in-place)
     * 
     * Time Complexity: O(n²) worst/average case, O(n) best case
     * Space Complexity: O(1)
     */
    public static void bubbleSort(int[] arr) {
        int n = arr.length;
        
        for (int i = 0; i < n - 1; i++) {
            boolean swapped = false;
            
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    swap(arr, j, j + 1);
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
     * @param arr Array of integers to sort (modified in-place)
     * 
     * Time Complexity: O(n²) for all cases
     * Space Complexity: O(1)
     */
    public static void bubbleSortBasic(int[] arr) {
        int n = arr.length;
        
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    swap(arr, j, j + 1);
                }
            }
        }
    }
    
    /**
     * Utility method to swap two elements in an array.
     * 
     * @param arr Array containing the elements
     * @param i Index of first element
     * @param j Index of second element
     */
    private static void swap(int[] arr, int i, int j) {
        int temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
    }
    
    /**
     * Utility method to print array contents in a formatted way.
     * 
     * @param arr Array to print
     */
    public static void printArray(int[] arr) {
        System.out.print("[");
        for (int i = 0; i < arr.length; i++) {
            System.out.print(arr[i]);
            if (i < arr.length - 1) {
                System.out.print(", ");
            }
        }
        System.out.print("]");
    }
    
    /**
     * Creates a copy of the given array.
     * 
     * @param arr Original array
     * @return Copy of the array
     */
    public static int[] copyArray(int[] arr) {
        int n = arr.length;
        int[] copy = new int[n];
        System.arraycopy(arr, 0, copy, 0, n);
        return copy;
    }
    
    /**
     * Main method demonstrating bubble sort with various test cases.
     * 
     * @param args Command line arguments (not used)
     */
    public static void main(String[] args) {
        int[][] testArrays = {
            {64, 34, 25, 12, 22, 11, 90},
            {5, 2, 8, 1, 9},
            {1},
            {},
            {3, 3, 3, 3},
            {5, 4, 3, 2, 1}
        };
        
        System.out.println("Bubble Sort Examples:");
        System.out.println("=".repeat(50));
        
        int numTests = testArrays.length;
        for (int i = 0; i < numTests; i++) {
            int[] original = testArrays[i];
            int[] sorted = copyArray(original);
            
            bubbleSort(sorted);
            
            System.out.println("Test " + (i + 1) + ":");
            System.out.print("Original: ");
            printArray(original);
            System.out.println();
            System.out.print("Sorted:   ");
            printArray(sorted);
            System.out.println();
            System.out.println();
        }
    }
}
