
"use strict";

const podio = document.getElementById("podio");
const listaRanking = document.getElementById("listaRanking");
const mensagem = document.getElementById("mensagem");
const btnAtualizar = document.getElementById("btnAtualizar");
const backBtn = document.getElementById("back")

// Exibe mensagens na página
function mostrarMensagem(texto) {
    mensagem.textContent = texto;
}

backBtn.addEventListener("click",()=>{
    window.history.back();
})

// Cria um elemento com texto seguro
function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag);

    if (classe) elemento.className = classe;
    if (texto !== undefined) elemento.textContent = texto;

    return elemento;
}

// Cria um card do pódio
function criarCardPodio(jogador, posicao, classe) {
    const card = criarElemento("div", `podio-card ${classe}`);

    const colocacao = criarElemento(
        "span",
        "podio-posicao",
        `${posicao}º lugar`
    );

    const nome = criarElemento("h3", "", jogador.nome);

    const pontos = criarElemento(
        "p",
        "pontuacao",
        `${jogador.maior_pontuacao} pontos`
    );

    const pokemon = criarElemento(
        "span",
        "",
        jogador.pokemon_recorde
            ? `Pokémon: ${jogador.pokemon_recorde}`
            : "Pokémon não informado"
    );

    card.append(colocacao, nome, pontos, pokemon);

    return card;
}

// Monta o pódio com os três primeiros
function renderizarPodio(jogadores) {
    podio.replaceChildren();

    if (jogadores.length === 0) return;

    const posicoes = [
        { indice: 1, posicao: 2, classe: "segundo" },
        { indice: 0, posicao: 1, classe: "primeiro" },
        { indice: 2, posicao: 3, classe: "terceiro" }
    ];

    posicoes.forEach(item => {
        const jogador = jogadores[item.indice];

        if (!jogador) return;

        const card = criarCardPodio(
            jogador,
            item.posicao,
            item.classe
        );

        podio.appendChild(card);
    });
}

// Monta a classificação geral
function renderizarClassificacao(jogadores) {
    listaRanking.replaceChildren();

    // Exibe os jogadores a partir do quarto lugar
    jogadores.slice(3).forEach((jogador, indice) => {
        const posicao = indice + 4;

        const item = criarElemento("div", "item-ranking");

        const numero = criarElemento(
            "span",
            "item-posicao",
            `${posicao}º`
        );

        const info = criarElemento("div", "item-info");

        const nome = criarElemento(
            "strong",
            "item-nome",
            jogador.nome
        );

        const pokemon = criarElemento(
            "span",
            "item-pokemon",
            jogador.pokemon_recorde
                ? `Pokémon: ${jogador.pokemon_recorde}`
                : "Pokémon não informado"
        );

        info.append(nome, pokemon);

        const pontos = criarElemento(
            "span",
            "item-pontos",
            `${jogador.maior_pontuacao} pts`
        );

        item.append(numero, info, pontos);

        listaRanking.appendChild(item);
    });
}

// Busca os dados no Supabase
async function carregarRanking() {
    mostrarMensagem("Carregando ranking...");

    btnAtualizar.disabled = true;

    try {
        const { data, error } = await window.supabaseNovaDex
            .from("jogadores")
            .select("nome, maior_pontuacao, pokemon_recorde")
            .order("maior_pontuacao", { ascending: false })
            .order("atualizado_em", { ascending: true });

        if (error) throw error;

        podio.replaceChildren();
        listaRanking.replaceChildren();

        if (!data || data.length === 0) {
            mostrarMensagem("Ainda não existem jogadores no ranking.");
            return;
        }

        renderizarPodio(data);
        renderizarClassificacao(data);

        mostrarMensagem(
            `${data.length} jogador(es) no ranking.`
        );

    } catch (error) {
        console.error("Erro ao carregar ranking:", error);

        mostrarMensagem(
            "Não foi possível carregar o ranking. Tente novamente."
        );

    } finally {
        btnAtualizar.disabled = false;
    }
}

// Botão de atualização
btnAtualizar.addEventListener("click", carregarRanking);

// Carrega ao abrir a página
carregarRanking();
