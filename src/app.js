import express from "express";

const app = express();
const PORT = 3000;


app.get("/", (req, res) => {
  res.json({
    message: "Library API",
    version: "1.0.0"
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    uptime: process.uptime() 
  });
});

app.get("/profile", (req, res) => {
  res.json({
    name: "Bat",
    role: "USER",
    email: "bat@example.com"
  });
});

app.get("/books/:id", (req, res) => {
  const id = Number(req.params.id); 

  res.json({
    id: id,
    title: "Node.js Basics"
  });
});


app.get("/about", (req, res) => {
  res.json({
    name: "library-api-js",
    version: "1.0.0",
    author: "Enkhtuvshin"
  });
});

app.get("/students", (req, res) => {
  res.json(["Бат", "Болд", "Сараа"]);
});

app.get("/courses", (req, res) => {
  res.json([
    { code: "BED411", name: "Backend хөгжүүлэлт" },
    { code: "CS101", name: "Програмчлалын үндэс" }
  ]);
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
