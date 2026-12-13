const username = "Syauqi";
const password = "Admin123";

function loginCheck(user, pass) {
  if (user === username && pass === password) {
    console.log("Login successful!");
  } else {
    console.log("Login failed. Please check your username and password.");
  }
}

loginCheck("Syauqi", "Admin123"); // Output: Login successful!
