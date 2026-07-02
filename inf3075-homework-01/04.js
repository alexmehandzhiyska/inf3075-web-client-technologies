// Iterate from 1 to 50
for (let num = 1; num <= 50; num++) {
    // If divisible by both 5 and 7, print 'Both'. If only by 5, print 'Five'. If only by 7, print 'Seven'. Otherwise, print the num
    if (num % 5 === 0 && num % 7 === 0) {
        console.log('Both');
    } else if (num % 5 === 0) {
        console.log('Five');
    } else if (num % 7 === 0) {
        console.log('Seven');
    } else {
        console.log(num);
    }
}