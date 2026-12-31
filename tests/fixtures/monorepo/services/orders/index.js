const express = require("express");

const app = express();

app.get("/orders", (req, res) => res.json([]));
app.post("/orders", (req, res) => res.status(201).json(req.body));

module.exports = app;
