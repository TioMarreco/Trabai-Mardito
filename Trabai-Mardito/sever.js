const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// agora serve a mesma pasta onde está o server.js
app.use(express.static(__dirname));

let pokemons = [];
let currentId = 1;

// Rotas CRUD
app.get("/pokemons", (req, res) => {
  res.json(pokemons);
});

app.get("/pokemons/:id", (req, res) => {
  const pokemon = pokemons.find(p => p.id === parseInt(req.params.id));
  if (!pokemon) return res.status(404).json({ error: "Pokémon não encontrado" });
  res.json(pokemon);
});

app.post("/pokemons", (req, res) => {
  const { numero, nome, tipo1, tipo2 } = req.body;
  const novoPokemon = { id: currentId++, numero, nome, tipo1, tipo2 };
  pokemons.push(novoPokemon);
  res.status(201).json(novoPokemon);
});

app.put("/pokemons/:id", (req, res) => {
  const pokemon = pokemons.find(p => p.id === parseInt(req.params.id));
  if (!pokemon) return res.status(404).json({ error: "Pokémon não encontrado" });

  const { numero, nome, tipo1, tipo2 } = req.body;
  pokemon.numero = numero;
  pokemon.nome = nome;
  pokemon.tipo1 = tipo1;
  pokemon.tipo2 = tipo2;
  res.json(pokemon);
});

app.delete("/pokemons/:id", (req, res) => {
  const index = pokemons.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ error: "Pokémon não encontrado" });

  const removido = pokemons.splice(index, 1);
  res.json(removido[0]);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
