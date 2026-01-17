const vowels = ['a', 'e', 'i', 'o', 'u'];

function countVowels(userValue: string): string[] | string | undefined{
    const result: string[] = [];
    if(typeof userValue !== 'string'){
        console.log("only strings are allowed");
        return; // make an early return
    }
    for(let i=0; i<userValue.length; i++){
        const userVal = userValue[i];
        if(userVal && vowels.includes(userVal.toLowerCase())){
            result.push(userVal);
        }
    }
    result.length > 1 ? console.log(result) : console.log('No Vowels found for you input');
    return result.length > 0 ? result : 'No Vowels found for you input';
}

countVowels("Ranjan");
countVowels("mrf")
// countVowels(111)