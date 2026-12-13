const fs = require("fs");

try {
  const data = fs.readFileSync("example.txt", "utf8");
  console.log("Isi file:", data);
} catch (err) {
  console.error("Error reading file:", err);
}
