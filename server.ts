import express, {Request, Response} from "express";

const app = express();
app.use(express.json())
app.use(express.static('.'))

interface Filmes{
    id: number
    titulo: string
    nota: number
};
    
let filmes: Filmes[] = [
    {id: 1, titulo: "Harry Potter eo Prisioneiro de Azkaban", nota: 10},
    {id: 2, titulo: "Tropa de Elite", nota: 9.5}
];

let proximoID = 3;

app.get('/api/filmes', (req: Request, res: Response) => {
    setTimeout(() => {
        res.status(200).json(filmes)
    }, 1000 )
});

app.post('/api/filmes', (req: Request, res: Response) => {
   const dados = req.body as Omit<Filmes, 'id'>

   if(!dados.titulo || dados.nota === undefined){
    return res.status(400).json({erro: "Titulo é notas são obrigatórios"})
   };

   const novoFilme: Filmes = {
    id: proximoID++,
    titulo: dados.titulo,
    nota: Number(dados.nota)
   }
   filmes.push(novoFilme)
   return res.status(201).json(novoFilme)
});

app.put('/api/filmes/:id', (req:Request, res:Response) => {
    const id = Number(req.params.id)

    const filme = filmes.find(f => f.id === id)
    if(!filme) {
        return res.status(404).json({erro: "Filme não encontrado"})
    }

    const dados = req.body as Partial<Omit<Filmes, 'id'>>
    if(dados.titulo !== undefined){
        filme.titulo = dados.titulo
    }
    if(dados.nota !== undefined){
        filme.nota = Number(dados.nota)
    }
    return res.status(200).json(filme)
});

app.delete('/api/filmes/:id', (req: Request, res: Response) => {
    const id = Number(req.params.id)

    const filmeId = filmes.findIndex(f => f.id === id)
    if(filmeId < 0){
        return res.status(404).json({erro: "Filme não encontrado"})
    }
    filmes.splice(filmeId, 1)
    return res.status(204).send()
});

app.listen(3000, () => {
    console.log("Servidor rodando na porta 3000");
});

