let jogo = {
    numeroSecreto: Math.floor(Math.random() * 100) + 1,
    tentativas: 0,
    maxTentativas: 10,

    verificarPalpite: function(palpite) {
        this.tentativas++;
        if (palpite === this.numeroSecreto) {
            return "Parabéns! Você adivinhou o número em " + this.tentativas + " tentativas.";
        } else if (this.tentativas >= this.maxTentativas) {
            return "Fim de jogo! O número secreto era " + this.numeroSecreto + ".";
        } else if (palpite < this.numeroSecreto) {
            return "Tente um número maior!";
        } else {
            return "Tente um número menor!";
        }
    }
};

function checkGuess() {
    const palpite = parseInt(document.getElementById('guessInput').value);
    const resultado = jogo.verificarPalpite(palpite);
    document.getElementById('result').innerText = resultado;
}

function resetGame() {
    jogo.numeroSecreto = Math.floor(Math.random() * 100) + 1;
    jogo.tentativas = 0;
    document.getElementById('result').innerText = '';
    document.getElementById('guessInput').value = '';
}