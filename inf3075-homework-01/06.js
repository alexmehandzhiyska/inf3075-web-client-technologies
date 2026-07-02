// Function to find largest num in array – 1 parameter (arr) and returns max
function findLargestNum(arr) {
    // Initially set up max to be the first array element
    let max = arr[0];

    // Iterate through the rest of the indeces and through them, elements
    for (let i = 1; i < arr.length; i++) {
        let currentNum = arr[i];

        // If current element is greater than the current max, then we have a new max value and set it
        if (currentNum > max) {
            max = currentNum;
        }
    }

    // After checking all array elements, return max num
    return max;
}

// Test with 3 different arrays
console.log(findLargestNum([3, -5, 26, 7]));
console.log(findLargestNum([-10, 0]));
console.log(findLargestNum([65, 2, 9, -80]));
