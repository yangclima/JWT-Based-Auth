const express = require("express");
const jwt = require("jsonwebtoken");

const dotenv = require("dotenv");
dotenv.config({ path: "./.env.development", quiet: true });

const app = express();
app.use(express.json());

// Middleware responsável por verificar a presença e validade do token JWT no cabeçalho da requisição. Se o token for válido, a função adiciona as informações do usuário à requisição e chama a próxima função de middleware. Caso contrário, retorna um status de erro apropriado.
function authenticateToken(req, res, next) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.sendStatus(401);
  }

  jwt.verify(token, process.env.JWT_ACCESS_SECRET, (err, user) => {
    if (err) {
      return res.sendStatus(403);
    }
    req.user = user;
    next();
  });
}

// Mock para a database de posts
const posts = [
  {
    username: "John",
    title: "John's First Post",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    username: "John",
    title: "John's Second Post",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    username: "Jane",
    title: "Jane's Post",
    content:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

app.get("/posts", authenticateToken, (req, res) => {
  res.json(posts.filter((post) => post.username === req.user.name));
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on url http://localhost:${PORT}`);
});
