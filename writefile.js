const fs = require("fs");

const data = JSON.stringify({ name: "John Doe", age: 30, city: "New York" });

fs.writeFile("example.json", data, (err) => {
  if (err) {
    console.error("Error writing file:", err);
  } else console.log("File has been written successfully.");
});
