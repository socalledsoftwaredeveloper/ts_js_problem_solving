var arrayValues = [3, 98, 1];
function sortMax(arrayValues) {
    for (var i = 0; i < arrayValues.length; i++) {
        for (var j = 0; j < arrayValues.length - i - 1; j++) {
            if (arrayValues[j] < arrayValues[j + 1]) {
                var temp = arrayValues[j + 1];
                arrayValues[j + 1] = arrayValues[j];
                arrayValues[j] = temp;
            }
        }
    }
    console.log("Max value in array is: ".concat([arrayValues[0]]));
}
;
sortMax(arrayValues);
