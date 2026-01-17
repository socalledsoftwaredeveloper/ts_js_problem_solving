let arr_Values: number[] = [3, 98, 1];

function sortMin(arr_Values: number[]){
    for(let i=0; i<arr_Values.length; i++){
        for(let j=0; j<arr_Values.length-i-1; j++){
            if(arr_Values[j] < arr_Values[j+1]){
                let temp = arr_Values[j+1];
                arr_Values[j+1] = arr_Values[j];
                arr_Values[j] = temp;
            }
        }
    }
    console.log(`Min value in array is: ${arr_Values[arr_Values.length-1]}`);
};

sortMin(arr_Values);