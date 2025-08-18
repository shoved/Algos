def bubble_sort(arr):
    """
    Sorts an array using the bubble sort algorithm.
    
    Args:
        arr: List of comparable elements to sort
        
    Returns:
        List: Sorted array in ascending order
    """
    n = len(arr)
    
    for i in range(n):
        swapped = False
        
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
                swapped = True
        
        if not swapped:
            break
    
    return arr


def bubble_sort_basic(arr):
    """
    Basic implementation of bubble sort without optimization.
    
    Args:
        arr: List of comparable elements to sort
        
    Returns:
        List: Sorted array in ascending order
    """
    n = len(arr)
    
    for i in range(n):
        for j in range(0, n - i - 1):
            if arr[j] > arr[j + 1]:
                arr[j], arr[j + 1] = arr[j + 1], arr[j]
    
    return arr


if __name__ == "__main__":
    test_arrays = [
        [64, 34, 25, 12, 22, 11, 90],
        [5, 2, 8, 1, 9],
        [1],
        [],
        [3, 3, 3, 3],
        [5, 4, 3, 2, 1]
    ]
    
    print("Bubble Sort Examples:")
    print("=" * 50)
    
    for i, arr in enumerate(test_arrays, 1):
        original = arr.copy()
        sorted_arr = bubble_sort(arr.copy())
        
        print(f"Test {i}:")
        print(f"Original: {original}")
        print(f"Sorted:   {sorted_arr}")
        print()