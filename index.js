const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <h1>🚀 Meu App com CI/CD!</h1>
    <p>Versão: 1.0.0</p>
    <p>Mensagem: Pipeline funcionando!</p>
    <p>Atualizado: ${new Date().toLocaleString()}</p>
  `);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
