const fs = require("fs");

try {
  const data = fs.readFileSync("example.txt", "utf8");
  console.log("Isi file:", data);
} catch (err) {
  console.error("Error reading file:", err);
}

// Asyncronous read
fs.readFile("example.txt", "utf8", (err, data) => {
  if (err) {
    console.error("Error reading file:", err);
  } else {
    console.log("Isi file:", data);
  }
});
