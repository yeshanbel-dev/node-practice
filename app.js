const fs = require("fs");

try {

  // 2. አሁን ፋይሉን መልሰን እናንብበው
  const dataWritten = fs.readFileSync("text.txt", "utf8"); 
  
  // console.log("የተነበበው ፋይል ይዘት👇");
  console.log(dataWritten); // አሁን የግድ ያትማል!

} catch (err) {
  console.error("ስህተት ተፈጥሯል፦ ፋይሉን ማግኘት አልቻልኩም -", err.message);
}