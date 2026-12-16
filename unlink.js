const fs = require("fs");

fs.unlink("example.txt", (err) => {
  if (err) {
    console.error("Error deleting file:", err);
  } else {
    console.log("File has been deleted successfully.");
  }
});
