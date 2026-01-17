function oddEven(userValue) {
    if (userValue.trim() === '' || isNaN(Number(userValue))) {
        console.log("only numbers are allowed!");
        return;
    }
    var convertNum = Number(userValue);
    if (convertNum % 2 === 0) {
        console.log("Entered value is: EVEN");
    }
    else {
        console.log("Entered value is: ODD");
    }
}
oddEven('1a');
oddEven("12");
oddEven("21");
