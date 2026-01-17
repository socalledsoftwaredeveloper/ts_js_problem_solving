function reverseText(userValue: string | number){
    if(!isNaN(Number(userValue))){
        console.log("Please use string values to check");
        return;
    }
    const convertStr = userValue.toString().toLowerCase();
    const convertStr_arr:string[] = convertStr.split('').reverse();
    const reversedString: string = convertStr_arr.join('');
    console.log('reversed string of ', userValue , 'is : ', reversedString);
};

reverseText("Ranjan");
reverseText("Max");