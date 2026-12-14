const fs = require('fs')
// Importing the other module into this js module
const myFirMultiplier = require('./myFirst');
const mySecMultiplier = require ('./mySecond');
    // saving the value of Imported module functions
// let result1 = myFirMultiplier.myMultiplier(5);
// let result2 = mySecMultiplier.myMultiplier(5);
// // priniting the output
// console.log("Output from myFirst (with 5):", result1);
// console.log("Output from mySecond (with 5):", result2);


 const res1 = myFirMultiplier.myMultiplier(14);
// console.log(myFirMultiplier.myMultiplier(14));
const text1 =`The value of 14 when passed through the myMultiplier function is (${res1}).\n`
fs.writeFile("result.txt", text1, (err)=>{
    if(err) throw err;
    console.log("First result saved to results .txt");
})

// test 2
const res2 = mySecMultiplier.myMultiplier(15);
const text2 = `The value of 15 when passed through the myMultiplier function is (${res2}).\n`;

// 4. ሁለተኛውን ውጤት አሮጌውን ሳናጠፋ መጨመር (Append)
// fs.appendFile አሮጌውን መረጃ ሳይነካ ፋይሉ መጨረሻ ላይ አዲስ መረጃ ይጨምራል
fs.appendFile('result.txt', text2, (err) => {
    if (err) {
console.error("ስህተት ተፈጥሯል፣ ፋይሉ አልተጻፈም፡", err.message)
    }
  
    console.log('Second result appended to results.txt');
});