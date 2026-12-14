// console.log("My first Moduule");

const myMultiplier = (n)=>{
   return 2*n;
};
let twoMultiplier = myMultiplier();
// console.log(twoMultiplier);

module.exports = {myMultiplier};