let num1 = prompt('Choose a number')
let num2 = prompt('Choose a second number')

if (num1 > num2) {
    document.write(num1)
} else if(num2 > num1) {
    document.write(num2)
} else {
    document.write('The numbers are equal')
}