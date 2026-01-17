function reverseText(userValue) {
    if (!isNaN(Number(userValue))) {
        console.log("Please use string values to check");
        return;
    }
    var convertStr = userValue.toString().toLowerCase();
    var convertStr_arr = convertStr.split('').reverse();
    var reversedString = convertStr_arr.join('');
    console.log('reversed string of ', userValue, 'is : ', reversedString);
}
;
reverseText("Ranjan");
reverseText("Max");
