const fs = require("fs");

// reading a directory ..
fs.readdir("./", (err, files) => {
  if (err) {
    return console.error("error reading the directory");
  }
  console.log("directory content", files);
});
// read files using sync method
const files2 = fs.readdirSync("./");
console.log("Directory content", files2);

const dirName = "newDirectory";

if (fs.existsSync(dirName)) {
  console.log("directory exist");
} else {
  console.log("directory doesnt exist");
}

// rmdir method to remove empty directories
// rm method to delete directories which has files in it
// node will not remove a diretory with files until recursive holds the value of true 
//fs.rmdir({ recursive: true }) is deprecated
fs.rm("newDirectory2", { recursive: true }, (err) => {
  if (err) {
    return console.error("error occured ");
  }
  console.log("directory removed ");
});

fs.rename("newDirectory", "renameddirectory", (err) => {
  if (err) {
    return console.error("error occured,", err);
  }
  console.log("directory renamed successfully ");
});

fs.stat("./", (err, stats) => {
  if (err) {
    return console.error("", err);
  }
  console.log("stats:", stats);
  console.log("is directory ?:", stats.isDirectory());
});

fs.watch("./", (eventType,filename) => {
    console.log (`Event: ${eventType}`)
    if (filename) {
        console.log (`filename: ${filename}`)
    }
});
