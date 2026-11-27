"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const app = (0, express_1.default)();
app.use(express_1.default.json());
app.use(express_1.default.static('.'));
;
let filmes = [
    { id: 1, titulo: "Harry Potter eo Prisioneiro de Azkaban", nota: 10 },
    { id: 2, titulo: "Tropa de Elite", nota: 9.5 }
];
let proximoID = 3;
app.get('/api/filmes', (req, res) => {
    setTimeout(() => {
        res.status(200).json(filmes);
    }, 1000);
});
app.post('/api/filmes', (req, res) => {
    const dados = req.body;
    if (!dados.titulo || dados.nota === undefined) {
        return res.status(400).json({ erro: "Titulo é notas são obrigatórios" });
    }
    ;
    const novoFilme = {
        id: proximoID++,
        titulo: dados.titulo,
        nota: Number(dados.nota)
    };
    filmes.push(novoFilme);
    return res.status(201).json(novoFilme);
});
app.put('/api/filmes/:id', (req, res) => {
    const id = Number(req.params.id);
    const filme = filmes.find(f => f.id === id);
    if (!filme) {
        return res.status(404).json({ erro: "Filme não encontrado" });
    }
    const dados = req.body;
    if (dados.titulo !== undefined) {
        filme.titulo = dados.titulo;
    }
    if (dados.nota !== undefined) {
        filme.nota = Number(dados.nota);
    }
    return res.status(200).json(filme);
});
app.delete('/api/filmes/:id', (req, res) => {
    const id = Number(req.params.id);
    const filmeId = filmes.findIndex(f => f.id === id);
    if (filmeId < 0) {
        return res.status(404).json({ erro: "Filme não encontrado" });
    }
    filmes.splice(filmeId, 1);
    return res.status(204).send();
});
app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});
