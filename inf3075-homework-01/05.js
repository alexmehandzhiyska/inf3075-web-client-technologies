// Function for min value - take in 2 numeric parameters, return smaller one
function min(num1, num2) {
    // If first num is smaller than second, return first
    if (num1 < num2) {
        return num1;
    }

    // If the if wasn't executed and didn't terminate the function, then second num must be smaller (or equal if we test the edge case)
    return num2;
}

// Test with different numbers (positive and negative)
console.log(min(3, 6));
console.log(min(8, 6));
console.log(min(8, -6));
console.log(min(-6, -6));
console.log(min(0, -3));
console.log(min(9, -2));