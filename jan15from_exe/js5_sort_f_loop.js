var arrValues = [3, 98, 1];
function sort(arrValues) {
    for (var i = 0; i < arrValues.length; i++) {
        for (var j = 0; j < arrValues.length - i - 1; j++) {
            if (arrValues[j] < arrValues[j + 1]) {
                var temp = arrValues[j + 1];
                arrValues[j + 1] = arrValues[j];
                arrValues[j] = temp;
            }
        }
    }
    console.log("finally sorted array is: ".concat(arrValues));
}
;
sort(arrValues);
