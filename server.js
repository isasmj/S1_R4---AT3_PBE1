const express = require('express');
const app = express();
const PORT = 8081;

const fs = require('fs');
const path = require('path');

app.use(express.json());

app.post('/usuarios', (req, res) => {
    try {
        const { nome, email, senha } = req.body;
        const nomeValido = typeof nome === 'string' && nome.trim().length >= 3;
        const emailValido = typeof email === 'string' && email.includes('@');
        const senhaValida = typeof senha === 'string' && senha.length >= 4;
        if (nomeValido && emailValido && senhaValida) {
            const novoUsuario = { nome, email, senha };
            const caminhoArquivo = "usuarios.json";

            let usuarios = [];
            if (fs.existsSync(caminhoArquivo)) {
                const dadosExistentes = fs.readFileSync(caminhoArquivo, 'utf-8');
                usuarios = JSON.parse(dadosExistentes);
            }

            usuarios.push(novoUsuario);
            fs.writeFileSync(caminhoArquivo, JSON.stringify(usuarios, null, 2));
            res.status(201).json({ message: 'Usuário cadastrado com sucesso!' });

        } else {
            res.status(400).json({
                message: 'Dados invalidos. verifique se o nome tem pelo menos 3 caracteres, o email contem "@" e a senha tem no minimo 4 caracteres.'

            });
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Ocorreu um erro ao processar a solicitação.', errorMessage: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`O server está rodando na porta: ${PORT}`);
});