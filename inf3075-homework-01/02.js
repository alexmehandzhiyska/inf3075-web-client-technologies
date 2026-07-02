// Outer loop to iterate through the rows
for (let i = 1; i <= 5; i++) {
    // Because in JS we cannot specify end='', when we need to display chars on one line, we set up a variable and add to it instead of using console.log directly
    let line = '';

    // Inner loop to add the corresponding count of + to the row
    for (let j = 1; j <= i; j++) {
        line += '+ ';
    }

    // Once the row is constructed, print it
    console.log(line);
}