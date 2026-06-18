let coinFlip
let numFlip = parseInt(prompt('How many times do you want to flip the coin?'))

for (let i = 1; i <= numFlip; i++) {
    coinFlip = Math.round(Math.random())
    if (coinFlip == 1) {
        console.log('Heads')
    } else if (coinFlip == 0) {
        console.log ('Tails')
    }
}
