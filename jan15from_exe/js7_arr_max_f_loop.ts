let arrayValues: number[] = [3, 98, 1];

function sortMax(arrayValues: number[]){
    for(let i=0; i<arrayValues.length; i++){
        for(let j=0; j<arrayValues.length-i-1; j++){
            if(arrayValues[j] < arrayValues[j+1]){
                let temp = arrayValues[j+1];
                arrayValues[j+1] = arrayValues[j];
                arrayValues[j] = temp;
            }
        }
    }
    console.log(`Max value in array is: ${[arrayValues[0]]}`);
};

sortMax(arrayValues);