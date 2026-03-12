const express = require("express");

const app = express();
dotenv.config();
const PORT = process.env.PORT
app.use(express.json());

// Sample data
let users = [
  { id: 1, name: "Leanne Graham", username: "Bret", email: "Sincere@april.biz" }
];

// 1️⃣ GET request - Get user info
app.get("/users/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);

  if (user) {
    res.status(200).json(user);
  } else {
    res.status(404).json({ message: "User not found" });
  }
});


// 2️⃣ POST request - Create user
app.post("/users", (req, res) => {

  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email,
    age: req.body.age
  };

  users.push(newUser);

  res.status(201).json(newUser);
});


// 3️⃣ PUT request - Update user
app.put("/users/:id", (req, res) => {

  const id = parseInt(req.params.id);
  const user = users.find(u => u.id === id);

  if (user) {
    user.name = req.body.name;
    user.email = req.body.email;

    res.status(200).json(user);
  } else {
    res.status(404).json({ message: "User not found" });
  }

});


// 4️⃣ DELETE request - Delete user
app.delete("/users/:id", (req, res) => {

  const id = parseInt(req.params.id);
  users = users.filter(u => u.id !== id);

  res.status(200).json({ message: "User deleted successfully" });

});


// 5️⃣ GET request with Authorization header
app.get("/secure-data", (req, res) => {

  const token = req.headers.authorization;

  if (token === "Bearer 12345") {
    res.status(200).json({ data: "This is secure data." });
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }

});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});