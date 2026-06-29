const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let items = [
  { id: 1, name: "Laptop" },
  { id: 2, name: "Smartphone" }
];

app.get("/items", (req, res) => {
  res.json(items);
});

app.post("/items", (req, res) => {
  const { name } = req.body;

  const newItem = {
    id: items.length + 1,
    name: name
  };
  items.push(newItem);
  res.status(201).json({
    message: "Item added successfully",
    item: newItem
  });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});