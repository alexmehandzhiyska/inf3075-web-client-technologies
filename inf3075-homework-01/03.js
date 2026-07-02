// Variables for the available options
let cards = ['Ace', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'Jack', 'Queen', 'King'];
let suits = ['Hearts', 'Diamonds', 'Clubs', 'Spades'];

// Function to generate random integer within a given range - reusable
function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Loop to generate a hand (5 cards)
for (let cardCount = 1; cardCount <= 5; cardCount++) {
    // Generate random indeces - 0-12 for cards because there are 13 options in the array, 0-3 for suits because there are 4 suits in the array
    let cardIdx = getRandomInt(0, 12)
    let suitIdx = getRandomInt(0, 3);

    // Get the corresponding cards
    let card = cards[cardIdx];
    let suit = suits[suitIdx];

    // Print result
    console.log(`Card ${cardCount}: ${card} of ${suit}`);
}