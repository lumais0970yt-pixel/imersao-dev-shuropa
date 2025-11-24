let cardContainer = document.querySelector(".card-container")
let dados = [];

window.addEventListener('DOMContentLoaded', iniciar);

function iniciarBusca() {
    const caixaBusca = document.getElementById('caixa-busca');
    const termoBusca = caixaBusca.value.toLowerCase();

    // Filtra o array 'dados' com base no termo de busca
    const dadosFiltrados = dados.filter(dado => {
        return dado.nome.toLowerCase().includes(termoBusca) ||
               dado.descricao.toLowerCase().includes(termoBusca);
    });

    // Renderiza apenas os cards que passaram no filtro
    renderizarCards(dadosFiltrados);
}

async function iniciar() {
    // Busca os dados do JSON
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    // Renderiza todos os cards inicialmente
    renderizarCards(dados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards antes de renderizar os novos
    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
                <h2>${dado.nome}</h2>
                <p>
                    ${dado.data_criacao}
                </p>
                <p>
                    ${dado.descricao}
                </p>
                <p>
                    <a href="${dado.link}" target="_blank">Saiba Mais</a>
                </p>
        `
        cardContainer.appendChild(article)
    }
}