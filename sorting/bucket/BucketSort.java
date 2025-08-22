import java.util.*;
import java.util.function.Function;

/**
 * Bucket Sort Algorithm Implementation in Java
 * 
 * This class demonstrates bucket sort algorithms with proper documentation,
 * generic implementations, and comprehensive test cases.
 * 
 * @author Algorithm Portfolio
 */
public class BucketSort {
    
    /**
     * Bucket sort implementation for floating-point numbers in range [0, 1).
     * 
     * @param arr Array of floating-point numbers to sort
     * @param bucketCount Number of buckets to use (if 0, uses array length)
     * @return New sorted array
     * 
     * Time Complexity: O(n + k) average case, O(n²) worst case
     * Space Complexity: O(n + k) where k is the number of buckets
     */
    public static double[] bucketSort(double[] arr, int bucketCount) {
        if (arr.length == 0) return arr.clone();
        
        int n = arr.length;
        int numBuckets = bucketCount > 0 ? bucketCount : n;
        
        // Create empty buckets
        List<List<Double>> buckets = new ArrayList<>(numBuckets);
        for (int i = 0; i < numBuckets; i++) {
            buckets.add(new ArrayList<>());
        }
        
        // Distribute elements into buckets
        for (double num : arr) {
            int bucketIndex = (int) (numBuckets * num);
            if (bucketIndex == numBuckets) bucketIndex--; // Handle edge case for 1.0
            buckets.get(bucketIndex).add(num);
        }
        
        // Sort individual buckets and concatenate
        List<Double> sorted = new ArrayList<>();
        for (List<Double> bucket : buckets) {
            if (!bucket.isEmpty()) {
                Collections.sort(bucket);
                sorted.addAll(bucket);
            }
        }
        
        return sorted.stream().mapToDouble(Double::doubleValue).toArray();
    }
    
    /**
     * Overloaded bucket sort with default bucket count.
     * 
     * @param arr Array of floating-point numbers to sort
     * @return New sorted array
     */
    public static double[] bucketSort(double[] arr) {
        return bucketSort(arr, 0);
    }
    
    /**
     * Generic bucket sort for integers within a specified range.
     * 
     * @param arr Array of integers to sort
     * @param minVal Minimum value in the array
     * @param maxVal Maximum value in the array
     * @param bucketCount Number of buckets to use (if 0, uses array length)
     * @return New sorted array
     * 
     * Time Complexity: O(n + k) average case, O(n²) worst case
     * Space Complexity: O(n + k) where k is the number of buckets
     */
    public static int[] bucketSortInt(int[] arr, int minVal, int maxVal, int bucketCount) {
        if (arr.length == 0) return arr.clone();
        
        int n = arr.length;
        int numBuckets = bucketCount > 0 ? bucketCount : n;
        
        // Handle case where all elements are the same
        if (minVal == maxVal) return arr.clone();
        
        // Create empty buckets
        List<List<Integer>> buckets = new ArrayList<>(numBuckets);
        for (int i = 0; i < numBuckets; i++) {
            buckets.add(new ArrayList<>());
        }
        
        // Distribute elements into buckets
        int range = maxVal - minVal;
        for (int num : arr) {
            int bucketIndex = Math.min(
                numBuckets - 1, 
                (numBuckets * (num - minVal)) / (range + 1)
            );
            buckets.get(bucketIndex).add(num);
        }
        
        // Sort individual buckets and concatenate
        List<Integer> sorted = new ArrayList<>();
        for (List<Integer> bucket : buckets) {
            if (!bucket.isEmpty()) {
                Collections.sort(bucket);
                sorted.addAll(bucket);
            }
        }
        
        return sorted.stream().mapToInt(Integer::intValue).toArray();
    }
    
    /**
     * Overloaded integer bucket sort with auto-detected min/max.
     * 
     * @param arr Array of integers to sort
     * @param bucketCount Number of buckets to use (if 0, uses array length)
     * @return New sorted array
     */
    public static int[] bucketSortInt(int[] arr, int bucketCount) {
        if (arr.length == 0) return arr.clone();
        
        int minVal = Arrays.stream(arr).min().orElse(0);
        int maxVal = Arrays.stream(arr).max().orElse(0);
        
        return bucketSortInt(arr, minVal, maxVal, bucketCount);
    }
    
    /**
     * Overloaded integer bucket sort with default parameters.
     * 
     * @param arr Array of integers to sort
     * @return New sorted array
     */
    public static int[] bucketSortInt(int[] arr) {
        return bucketSortInt(arr, 0);
    }
    
    /**
     * Generic bucket sort that works with any comparable type.
     * 
     * @param <T> The type of elements in the array
     * @param arr Array of elements to sort
     * @param keyExtractor Function to extract numeric key from elements
     * @param comparator Comparator for sorting elements
     * @param bucketCount Number of buckets to use (if 0, uses array length)
     * @return New sorted array
     * 
     * Time Complexity: O(n + k) average case, O(n²) worst case
     * Space Complexity: O(n + k) where k is the number of buckets
     */
    public static <T> T[] bucketSortGeneric(T[] arr, Function<T, Double> keyExtractor, 
                                          Comparator<T> comparator, int bucketCount) {
        if (arr.length == 0) return arr.clone();
        
        int n = arr.length;
        int numBuckets = bucketCount > 0 ? bucketCount : n;
        
        // Find min and max keys
        double minKey = Arrays.stream(arr).mapToDouble(keyExtractor::apply).min().orElse(0);
        double maxKey = Arrays.stream(arr).mapToDouble(keyExtractor::apply).max().orElse(0);
        
        // Handle case where all keys are the same
        if (minKey == maxKey) return arr.clone();
        
        // Create empty buckets
        List<List<T>> buckets = new ArrayList<>(numBuckets);
        for (int i = 0; i < numBuckets; i++) {
            buckets.add(new ArrayList<>());
        }
        
        // Distribute elements into buckets
        double range = maxKey - minKey;
        for (T item : arr) {
            double keyVal = keyExtractor.apply(item);
            int bucketIndex = Math.min(
                numBuckets - 1,
                (int) ((numBuckets * (keyVal - minKey)) / range)
            );
            buckets.get(bucketIndex).add(item);
        }
        
        // Sort individual buckets and concatenate
        List<T> sorted = new ArrayList<>();
        for (List<T> bucket : buckets) {
            if (!bucket.isEmpty()) {
                bucket.sort(comparator);
                sorted.addAll(bucket);
            }
        }
        
        @SuppressWarnings("unchecked")
        T[] result = (T[]) java.lang.reflect.Array.newInstance(
            arr.getClass().getComponentType(), 
            sorted.size()
        );
        return sorted.toArray(result);
    }
    
    /**
     * Insertion sort implementation for small arrays.
     * 
     * @param arr Array to sort in-place
     */
    public static void insertionSort(double[] arr) {
        int n = arr.length;
        for (int i = 1; i < n; i++) {
            double key = arr[i];
            int j = i - 1;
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
     * @param bucketCount Number of buckets to use (if 0, uses array length)
     * @return New sorted array
     */
    public static double[] bucketSortWithInsertion(double[] arr, int bucketCount) {
        if (arr.length == 0) return arr.clone();
        
        int n = arr.length;
        int numBuckets = bucketCount > 0 ? bucketCount : n;
        
        // Create empty buckets
        List<List<Double>> buckets = new ArrayList<>(numBuckets);
        for (int i = 0; i < numBuckets; i++) {
            buckets.add(new ArrayList<>());
        }
        
        // Distribute elements into buckets
        for (double num : arr) {
            int bucketIndex = (int) (numBuckets * num);
            if (bucketIndex == numBuckets) bucketIndex--;
            buckets.get(bucketIndex).add(num);
        }
        
        // Sort individual buckets using insertion sort and concatenate
        List<Double> sorted = new ArrayList<>();
        for (List<Double> bucket : buckets) {
            if (!bucket.isEmpty()) {
                double[] bucketArray = bucket.stream().mapToDouble(Double::doubleValue).toArray();
                insertionSort(bucketArray);
                for (double val : bucketArray) {
                    sorted.add(val);
                }
            }
        }
        
        return sorted.stream().mapToDouble(Double::doubleValue).toArray();
    }
    
    /**
     * Utility method to create a copy of a double array.
     * 
     * @param arr Original array
     * @return Copy of the array
     */
    public static double[] copyArray(double[] arr) {
        return arr.clone();
    }
    
    /**
     * Utility method to create a copy of an integer array.
     * 
     * @param arr Original array
     * @return Copy of the array
     */
    public static int[] copyArray(int[] arr) {
        return arr.clone();
    }
    
    /**
     * Utility method to format double array contents for display.
     * 
     * @param arr Array to format
     * @param precision Number of decimal places
     * @return Formatted string representation
     */
    public static String formatArray(double[] arr, int precision) {
        StringBuilder sb = new StringBuilder("[");
        int n = arr.length;
        for (int i = 0; i < n; i++) {
            sb.append(String.format("%." + precision + "f", arr[i]));
            if (i < n - 1) {
                sb.append(", ");
            }
        }
        sb.append("]");
        return sb.toString();
    }
    
    /**
     * Utility method to format integer array contents for display.
     * 
     * @param arr Array to format
     * @return Formatted string representation
     */
    public static String formatArray(int[] arr) {
        return Arrays.toString(arr);
    }
    
    /**
     * Helper class for testing custom objects.
     */
    static class Person {
        String name;
        int age;
        
        public Person(String name, int age) {
            this.name = name;
            this.age = age;
        }
        
        public int getAge() {
            return age;
        }
        
        @Override
        public String toString() {
            return String.format("{name: \"%s\", age: %d}", name, age);
        }
    }
    
    /**
     * Main method demonstrating bucket sort with various test cases.
     * 
     * @param args Command line arguments (not used)
     */
    public static void main(String[] args) {
        System.out.println("Bucket Sort Examples:");
        System.out.println("=".repeat(50));
        
        // Test with floating-point numbers [0, 1)
        double[][] floatTests = {
            {0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12, 0.23, 0.68},
            {0.5, 0.3, 0.8, 0.1, 0.9, 0.2, 0.7, 0.4, 0.6},
            {0.1},
            {},
            {0.5, 0.5, 0.5}
        };
        
        String[] floatTestNames = {
            "Random floats", "Ordered floats", "Single element", 
            "Empty array", "Duplicate elements"
        };
        
        System.out.println("Floating-Point Tests:");
        System.out.println("-".repeat(25));
        
        int numFloatTests = floatTests.length;
        for (int i = 0; i < numFloatTests; i++) {
            double[] original = copyArray(floatTests[i]);
            double[] sorted = bucketSort(floatTests[i]);
            
            System.out.println("Test " + (i + 1) + ": " + floatTestNames[i]);
            System.out.println("Original: " + formatArray(original, 2));
            System.out.println("Sorted:   " + formatArray(sorted, 2));
            System.out.println();
        }
        
        // Test with integers
        int[][] intTests = {
            {29, 25, 3, 49, 9, 37, 21, 43},
            {5, 2, 8, 1, 9, 3, 7, 4, 6},
            {100, 200, 300, 150, 250},
            {1},
            {}
        };
        
        String[] intTestNames = {
            "Random integers", "Small range", "Large numbers", 
            "Single element", "Empty array"
        };
        
        System.out.println("Integer Tests:");
        System.out.println("-".repeat(15));
        
        int numIntTests = intTests.length;
        for (int i = 0; i < numIntTests; i++) {
            int[] original = copyArray(intTests[i]);
            int[] sorted = bucketSortInt(intTests[i]);
            
            System.out.println("Test " + (i + 1) + ": " + intTestNames[i]);
            System.out.println("Original: " + formatArray(original));
            System.out.println("Sorted:   " + formatArray(sorted));
            System.out.println();
        }
        
        // Test with custom objects (Person)
        Person[] people = {
            new Person("Alice", 30),
            new Person("Bob", 25),
            new Person("Charlie", 35),
            new Person("Diana", 28)
        };
        
        System.out.println("Custom Object Tests:");
        System.out.println("-".repeat(20));
        
        Person[] originalPeople = people.clone();
        Person[] sortedByAge = bucketSortGeneric(
            people,
            person -> (double) person.getAge(),
            Comparator.comparingInt(Person::getAge),
            0
        );
        
        System.out.println("Test: Sort people by age");
        System.out.print("Original: [");
        int numPeople = originalPeople.length;
        for (int i = 0; i < numPeople; i++) {
            System.out.print(originalPeople[i]);
            if (i < numPeople - 1) System.out.print(", ");
        }
        System.out.println("]");
        
        System.out.print("Sorted:   [");
        int numSorted = sortedByAge.length;
        for (int i = 0; i < numSorted; i++) {
            System.out.print(sortedByAge[i]);
            if (i < numSorted - 1) System.out.print(", ");
        }
        System.out.println("]");
    }
}
