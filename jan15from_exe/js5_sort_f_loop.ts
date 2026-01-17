let arrValues: number[] = [3, 98, 1];

function sort(arrValues: number[]){
    for(let i=0; i<arrValues.length; i++){
        for(let j=0; j<arrValues.length-i-1; j++){
            if(arrValues[j] < arrValues[j+1]){
                let temp = arrValues[j+1];
                arrValues[j+1] = arrValues[j];
                arrValues[j] = temp;
            }
        }
    }
    console.log(`finally sorted array is: ${arrValues}`);
};

sort(arrValues);