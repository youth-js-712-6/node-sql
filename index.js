import express from 'express';
import golsRoutes from './routes/gols.js';

const port = 3000
const app = express()

// Configurando recebimento de informações via JSON
app.use(express.json())

// Registro de rotas de outros arquivos
app.use('/gols', golsRoutes)

// Registro de rota nesse mesmo arquivo
app.get('/', (req, res) => {
    res.send('Olá mundo!')
})

// Início do servidor
app.listen(port, () => {
    console.log('Servidor está rodando')
    console.log(`http://localhost:${port}`)
})
