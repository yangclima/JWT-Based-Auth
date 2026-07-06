const express = require("express");
const jwt = require("jsonwebtoken");

const dotenv = require("dotenv");
dotenv.config({ path: "./.env.development", quiet: true });

const app = express();

// Mock para a database de refresh tokens
let refreshTokens = [];

app.use(express.json());

// Função para gerar um token de acesso JWT com um tempo de expiração definido (30 segundos neste caso). O token é assinado usando uma chave secreta armazenada em variáveis de ambiente.
function generateAccessToken(user) {
  return jwt.sign(user, process.env.JWT_ACCESS_SECRET, { expiresIn: "30s" });
}

// Função para gerar um token de refresh JWT. O token é assinado usando uma chave secreta diferente, também armazenada em variáveis de ambiente e diferente da chave usada para o token de acesso. O token de refresh não possui um tempo de expiração definido, permitindo que seja usado para obter novos tokens de acesso quando necessário.
function generateRefreshToken(user) {
  return jwt.sign(user, process.env.JWT_REFRESH_SECRET);
}

app.post("/login", (req, res) => {
  // Aqui, por simplicidade, estamos apenas pegando o nome de usuário do corpo da requisição. Em uma aplicação real, você verificaria as credenciais do usuário (como senha) antes de gerar os tokens.
  const username = req.body.username;

  const user = { name: username };

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  // Salva o token de refresh na "database" (neste caso, um array em memória). Em uma aplicação real, você armazenaria isso em um banco de dados.
  refreshTokens.push(refreshToken);

  res.json({ access_token: accessToken, refresh_token: refreshToken });
});

app.post("/token", (req, res) => {
  const refreshToken = req.body.token;
  if (!refreshToken) return res.sendStatus(401);
  if (!refreshTokens.includes(refreshToken)) return res.sendStatus(403);

  jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    const accessToken = generateAccessToken({ name: user.name });
    res.json({ accessToken });
  });
});

app.delete("/logout", (req, res) => {
  refreshTokens = refreshTokens.filter((token) => token !== req.body.token);
  res.sendStatus(204);
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Server is running on url http://localhost:${PORT}`);
});
