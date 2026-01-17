function checkPalindrome(userValue) {
    var res = [];
    for (var i = 0; i <= userValue.length - 1; i++) {
        for (var j = userValue.length - i - 1; j >= userValue.length - i - 1; j--) {
            // console.log('i is: ', i , ' j is: ', j, ' userValue[i] is ', userValue[i], ' userValue[j] is: ', userValue[j]);
            if (userValue[j] === userValue[i]) {
                res.push(userValue[j]);
            }
            else {
                console.log("No Match found for Palindrome, exiting");
                return;
            }
        }
    }
    ;
    console.log("Your word =", userValue, "and Palindrome for your word is:", res.join(''));
    return res.join('');
}
;
checkPalindrome("madam");
checkPalindrome("racecar");
checkPalindrome("hey");
// i=0 j=4 userValue[i]=m userValue[j]=m
// i=1 j=3 userValue[i]=a userValue[j]=a
// i=2 j=2 userValue[i]=d userValue[j]=d
/**
 * NOTE the below version is more improved version by 1 loop
 
    function checkPalindrome(userValue: string): boolean {
        for (let i = 0; i < userValue.length / 2; i++) {
            if (userValue[i] !== userValue[userValue.length - 1 - i]) {
                return false;
            }
        }
        return true;
    }

    console.log(checkPalindrome("madam"));    // true
    console.log(checkPalindrome("racecar")); // true
    console.log(checkPalindrome("hey"));     // false

 */ 
