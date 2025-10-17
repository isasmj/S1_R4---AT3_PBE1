const express = require('express');
const app = express();
const PORT = 8081;

app.use(express.json());

app.post('/soma', (req, res) => {
    try {
        const { nums } = req.body;
        let arraySemStrings = nums.filter(nums => typeof nums !== 'string');
        if (arraySemStrings) {
            const soma = arraySemStrings.reduce(function (acumulador, valorAtual) {
                return acumulador + valorAtual;
            }, 0);

            res.status(201).json({ message: `O resultado da soma é ${soma} ` })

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

