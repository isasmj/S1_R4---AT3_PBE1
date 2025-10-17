const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/alunos', (req, res) => {
    try {
        const { nome, notas } = req.body;
        if (nome && notas) {
            const soma = notas.reduce(function (acumulador, valorAtual) {
                return acumulador + valorAtual;
            }, 0);

            const media = soma / notas.length
            if (media > 6) {
                resultado = "aprovado"
            } else {
                resultado = "Reprovado"
            }

              let MediaDuasCasas = media.toFixed(2);

        res.status(201).json({ message: `Olá ${nome} sua media é ${MediaDuasCasas} e você foi ${resultado} ` })

        } else {
            res.send("Ocorreu um error, verifique se todos os compos tem dados e se eles estão corretos")
        }

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Ocorreu um erro ao processar a solicitação ', errorMessage: error.message })
    }
})

app.listen(PORT, () => {
    console.log(`O server está rodando na porta: ${PORT}`);
});

