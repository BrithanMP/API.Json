const express = requiere('espress');
const app = express = require();
const port = 3000;

app.use(express.json());

let boocks = [
{
     id: 1,
    title: 'Cien años de soledad',
    author: 'Gabriel Garcia Marquez'
},
{
    id: 2,
    title: 'Don Quijote',
    author: 'Miguel de Cervantes'
}
   
];

app.get('/', (rec, res) => {
    res.send('Hello world!');
});

app.listen(port, () => {
    console.log(`servidor corriendo en htt://localhost:${port}`);
});

app.get('/api/books/:id', (req, res) => {
    
    const id = paraseInt(req.params.id);

    const boocks = findIndex(b => b.id === id);

    if (!book){
        return res. status(404).json({
            message: 'libro no encontrado'
        });
    }

    res.jason(book);
});

app.post('/api/books', (req, res) => {

    if (!title || !author){
        return res.status(400).json({

        message:'Datos obligatorios'
        });
    }

const newBook = {
    id: book.length > 0 ? books[books.length -1].id + 1 : 1,
    title,
    author
};

books.push(newBook);

res.status(201).json(newBook);

})

app.put('/api/books/:id', (req,res) => {
    const id = parseInt(req.params.id);
    const {tittle, author} = req.body;

    const book = books.find(b => b.id === id);

    if(!book) {
        return res.status(404).json({
            message: "No encontrado"
        });
    }

    book.title = tittle;
    book.author = author;

    res.json(book);
})

app.get('/', (req, res) => {
    res.send('Hello pitti!');
});

app.listen(port, () => {
    console.log('Servidor corriendo en http://localhost:${port}');
});