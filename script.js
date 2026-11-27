const perguntas = [
    "Você conhecia a vítima?",
    "Você trabalha com a vítima?",
    "Você já teve um relacionamento com a vítima?",
    "Você tinha algo contra a vítima?",
    "Você viu a vítima cerca de 3 horas antes do ocorrido?",
    "Você vivia perto da vítima?",
    "Você já teve a intenção de fazer mal à vítima?",
    "Você telefonou para a vítima no dia do ocorrido?",
    "Estava no local do ocorrido?",
    "Acompanhava regularmente a vítima nas redes sociais?"
];

let sim = 0;
let indice = 0;

const perguntaElemento = document.getElementById("pergunta");
const progressoElemento = document.getElementById("progresso");
const barraElemento = document.getElementById("barra-progresso");
const resultadoElemento = document.getElementById("resultado");
const botoes = document.querySelector(".botoes");

function mostrarPergunta() {
    perguntaElemento.textContent = perguntas[indice];

    progressoElemento.textContent =
        `Pergunta ${indice + 1} de ${perguntas.length}`;

    barraElemento.style.width =
        `${(indice / perguntas.length) * 100}%`;
}

function responder(resposta) {
    if (resposta.trim().toLowerCase() === "sim") {
        sim++;
    }

    indice++;

    if (indice < perguntas.length) {
        mostrarPergunta();
    } else {
        finalizar();
    }
}

function finalizar() {
    barraElemento.style.width = "100%";

    progressoElemento.textContent = "Análise concluída";

    perguntaElemento.textContent = "Resultado da análise";

    botoes.style.display = "none";

    if (sim < 5) {
        resultadoElemento.innerHTML = `
            <h3>Classificação: Inocente</h3>
            <p>Quantidade de respostas SIM: ${sim}</p>
            <p>Resultado da simulação: Faixa 1.</p>
        `;
    } else if (sim === 5) {
        resultadoElemento.innerHTML = `
            <h3>Classificação: Suspeito</h3>
            <p>Quantidade de respostas SIM: ${sim}</p>
            <p>Resultado da simulação: Faixa 2.</p>
        `;
    } else if (sim >= 6 && sim <= 8) {
        resultadoElemento.innerHTML = `
            <h3>Classificação: Cúmplice</h3>
            <p>Quantidade de respostas SIM: ${sim}</p>
            <p>Resultado da simulação: Faixa 3.</p>
        `;
    } else {
        resultadoElemento.innerHTML = `
            <h3>Classificação: Culpado</h3>
            <p>Quantidade de respostas SIM: ${sim}</p>
            <p>Resultado da simulação: Faixa 4.</p>
        `;
    }

    resultadoElemento.innerHTML += `
        <p class="aviso">
            Esta classificação é fictícia e baseada apenas
            na contagem de respostas. Ela não determina
            culpa, inocência ou envolvimento real é apenas uma simulação.
        </p>

        <button onclick="reiniciar()" class="btn">
            REINICIAR
        </button>
    `;
}

function reiniciar() {
    sim = 0;
    indice = 0;

    resultadoElemento.innerHTML = "";

    botoes.style.display = "flex";

    mostrarPergunta();
}

mostrarPergunta();