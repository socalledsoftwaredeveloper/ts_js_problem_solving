var arr_Values = [3, 98, 1];
function sortMin(arr_Values) {
    for (var i = 0; i < arr_Values.length; i++) {
        for (var j = 0; j < arr_Values.length - i - 1; j++) {
            if (arr_Values[j] < arr_Values[j + 1]) {
                var temp = arr_Values[j + 1];
                arr_Values[j + 1] = arr_Values[j];
                arr_Values[j] = temp;
            }
        }
    }
    console.log("Min value in array is: ".concat(arr_Values[arr_Values.length - 1]));
}
;
sortMin(arr_Values);
