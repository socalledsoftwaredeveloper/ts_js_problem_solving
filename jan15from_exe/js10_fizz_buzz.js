function fizzBuzz(num) {
    if ((num % 3 === 0) && (num % 5 === 0)) {
        console.log('FizzBuzz');
    }
    else if (num % 3 === 0) {
        console.log('Fizz');
    }
    else if (num % 5 === 0) {
        console.log('Buzz');
    }
    else {
        console.log("Entered number is neither fizz/Buzz or both");
    }
}
;
fizzBuzz(1);
fizzBuzz(3);
fizzBuzz(5);
fizzBuzz(15);
