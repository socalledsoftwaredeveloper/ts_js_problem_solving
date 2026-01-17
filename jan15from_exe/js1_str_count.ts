function countWords(userValue: string){
    const result_without_gap = userValue.trim().length;
    const result_with_gap = userValue.length;
    console.log(`string count without gap is: `, result_without_gap);
    console.log(`string count with gap is: `, result_with_gap);
};

countWords("   Hello JS  ");
countWords(' 123456 ');

/**
 * NOTE: trim() removes extra space in left and right of the text start/end place not in-between
 */