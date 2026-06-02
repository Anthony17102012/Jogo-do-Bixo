let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = numeroAleatorio();
let tentativas = 1;

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;

    let fala = new SpeechSynthesisUtterance(texto);
    fala.lang = 'pt-BR';
    fala.rate = 1.2;

    window.speechSynthesis.speak(fala);
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Jogo do bicho');
    exibirTextoNaTela('p', `Escolha um número entre 1 e ${numeroLimite}`);
}

function verificarChute() {
    let chute = parseInt(document.querySelector('input').value);

    if (chute === numeroSecreto) {
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';

        exibirTextoNaTela('h1', 'Isso aí, você acertou!');
        exibirTextoNaTela(
            'p',
            `Você descobriu o número secreto com ${tentativas} ${palavraTentativa}!`
        );

        document
            .getElementById('reiniciar')
            .removeAttribute('disabled');
    } else {
        exibirTextoNaTela('h1', 'Você errou!');

        if (chute > numeroSecreto) {
            exibirTextoNaTela('p', 'O número secreto é menor.');
        } else {
            exibirTextoNaTela('p', 'O número secreto é maior.');
        }

        tentativas++;
        limparCampo();
    }
}

function numeroAleatorio() {
    if (listaDeNumerosSorteados.length === numeroLimite) {
        listaDeNumerosSorteados = [];
    }

    let numeroEscolhido =
        parseInt(Math.random() * numeroLimite + 1);

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return numeroAleatorio();
    }

    listaDeNumerosSorteados.push(numeroEscolhido);
    console.log(listaDeNumerosSorteados);

    return numeroEscolhido;
}

function limparCampo() {
    let campo = document.querySelector('input');
    campo.value = '';
}

function reiniciarJogo() {
    numeroSecreto = numeroAleatorio();
    tentativas = 1;

    limparCampo();

    exibirMensagemInicial();

    document
        .getElementById('reiniciar')
        .setAttribute('disabled', true);
}

exibirMensagemInicial();