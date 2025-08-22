def bucket_sort(arr, bucket_count=None):
    """
    Bucket sort implementation for floating-point numbers in range [0, 1).
    
    Args:
        arr: List of floating-point numbers to sort
        bucket_count: Number of buckets to use (default: length of array)
        
    Returns:
        List: Sorted array in ascending order
        
    Time Complexity: O(n + k) average case, O(n²) worst case
    Space Complexity: O(n + k) where k is the number of buckets
    """
    if not arr:
        return arr
    
    n = len(arr)
    if bucket_count is None:
        bucket_count = n
    
    # Create empty buckets
    buckets = [[] for _ in range(bucket_count)]
    
    # Distribute elements into buckets
    for num in arr:
        bucket_index = int(bucket_count * num)
        if bucket_index == bucket_count:  # Handle edge case for 1.0
            bucket_index -= 1
        buckets[bucket_index].append(num)
    
    # Sort individual buckets and concatenate
    sorted_arr = []
    for bucket in buckets:
        if bucket:
            bucket.sort()  # Using Python's built-in sort (Timsort)
            sorted_arr.extend(bucket)
    
    return sorted_arr


def bucket_sort_int(arr, min_val=None, max_val=None, bucket_count=None):
    """
    Generic bucket sort for integers within a specified range.
    
    Args:
        arr: List of integers to sort
        min_val: Minimum value in the array (auto-detected if None)
        max_val: Maximum value in the array (auto-detected if None)
        bucket_count: Number of buckets to use (default: length of array)
        
    Returns:
        List: Sorted array in ascending order
        
    Time Complexity: O(n + k) average case, O(n²) worst case
    Space Complexity: O(n + k) where k is the number of buckets
    """
    if not arr:
        return arr
    
    n = len(arr)
    if bucket_count is None:
        bucket_count = n
    if min_val is None:
        min_val = min(arr)
    if max_val is None:
        max_val = max(arr)
    
    # Handle case where all elements are the same
    if min_val == max_val:
        return arr[:]
    
    # Create empty buckets
    buckets = [[] for _ in range(bucket_count)]
    
    # Distribute elements into buckets
    range_size = max_val - min_val
    for num in arr:
        bucket_index = min(bucket_count - 1, (bucket_count * (num - min_val)) // (range_size + 1))
        buckets[bucket_index].append(num)
    
    # Sort individual buckets and concatenate
    sorted_arr = []
    for bucket in buckets:
        if bucket:
            bucket.sort()
            sorted_arr.extend(bucket)
    
    return sorted_arr


def bucket_sort_generic(arr, key_func=None, bucket_count=None):
    """
    Generic bucket sort that works with custom key functions.
    
    Args:
        arr: List of elements to sort
        key_func: Function to extract sortable key from elements (default: identity)
        bucket_count: Number of buckets to use (default: length of array)
        
    Returns:
        List: Sorted array in ascending order
        
    Time Complexity: O(n + k) average case, O(n²) worst case
    Space Complexity: O(n + k) where k is the number of buckets
    """
    if not arr:
        return arr
    
    if key_func is None:
        key_func = lambda x: x
    
    n = len(arr)
    if bucket_count is None:
        bucket_count = n
    
    # Find min and max keys
    keys = [key_func(item) for item in arr]
    min_key = min(keys)
    max_key = max(keys)
    
    # Handle case where all keys are the same
    if min_key == max_key:
        return arr[:]
    
    # Create empty buckets
    buckets = [[] for _ in range(bucket_count)]
    
    # Distribute elements into buckets
    range_size = max_key - min_key
    for item in arr:
        key_val = key_func(item)
        bucket_index = min(bucket_count - 1, int(bucket_count * (key_val - min_key) / range_size))
        buckets[bucket_index].append(item)
    
    # Sort individual buckets and concatenate
    sorted_arr = []
    for bucket in buckets:
        if bucket:
            bucket.sort(key=key_func)
            sorted_arr.extend(bucket)
    
    return sorted_arr


def insertion_sort(arr):
    """
    Insertion sort for small arrays (alternative to built-in sort).
    
    Args:
        arr: List to sort in-place
    """
    n = len(arr)
    for i in range(1, n):
        key = arr[i]
        j = i - 1
        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
        arr[j + 1] = key


def bucket_sort_with_insertion(arr, bucket_count=None):
    """
    Bucket sort using insertion sort for individual buckets.
    
    Args:
        arr: List of floating-point numbers to sort
        bucket_count: Number of buckets to use (default: length of array)
        
    Returns:
        List: Sorted array in ascending order
    """
    if not arr:
        return arr
    
    n = len(arr)
    if bucket_count is None:
        bucket_count = n
    
    # Create empty buckets
    buckets = [[] for _ in range(bucket_count)]
    
    # Distribute elements into buckets
    for num in arr:
        bucket_index = int(bucket_count * num)
        if bucket_index == bucket_count:
            bucket_index -= 1
        buckets[bucket_index].append(num)
    
    # Sort individual buckets using insertion sort and concatenate
    sorted_arr = []
    for bucket in buckets:
        if bucket:
            insertion_sort(bucket)
            sorted_arr.extend(bucket)
    
    return sorted_arr


if __name__ == "__main__":
    print("Bucket Sort Examples:")
    print("=" * 50)
    
    # Test with floating-point numbers [0, 1)
    float_tests = [
        [0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12, 0.23, 0.68],
        [0.5, 0.3, 0.8, 0.1, 0.9, 0.2, 0.7, 0.4, 0.6],
        [0.1],
        [],
        [0.5, 0.5, 0.5]
    ]
    
    print("Floating-Point Tests:")
    print("-" * 25)
    
    for i, test_arr in enumerate(float_tests, 1):
        original = test_arr.copy()
        sorted_arr = bucket_sort(test_arr.copy())
        
        print(f"Test {i}:")
        print(f"Original: {original}")
        print(f"Sorted:   {sorted_arr}")
        print()
    
    # Test with integers
    int_tests = [
        [29, 25, 3, 49, 9, 37, 21, 43],
        [5, 2, 8, 1, 9, 3, 7, 4, 6],
        [100, 200, 300, 150, 250],
        [1],
        []
    ]
    
    print("Integer Tests:")
    print("-" * 15)
    
    for i, test_arr in enumerate(int_tests, 1):
        original = test_arr.copy()
        sorted_arr = bucket_sort_int(test_arr.copy())
        
        print(f"Test {i}:")
        print(f"Original: {original}")
        print(f"Sorted:   {sorted_arr}")
        print()
    
    # Test with strings (generic bucket sort)
    string_tests = [
        ["banana", "apple", "cherry", "date", "elderberry"],
        ["zebra", "ant", "mouse", "elephant"],
        ["hello"],
        []
    ]
    
    print("String Tests (Generic):")
    print("-" * 23)
    
    for i, test_arr in enumerate(string_tests, 1):
        original = test_arr.copy()
        # Use first character as key for demonstration
        sorted_arr = bucket_sort_generic(test_arr.copy(), key_func=lambda x: ord(x[0]) if x else 0)
        
        print(f"Test {i}:")
        print(f"Original: {original}")
        print(f"Sorted:   {sorted_arr}")
        print()
