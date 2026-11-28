import {
    listarLivros,
    cadastrarLivro,
    excluirLivro,
    atualizarLivro,
    listarLivrosDigitais,
    cadastrarLivroDigital,
    excluirLivroDigital,
    atualizarLivroDigital
} from "./api.js";

// ========================================
// ELEMENTOS DO FORMULÁRIO
// ========================================

const formulario = document.getElementById("form-livro");
const modal = document.getElementById("modal-livro");

const botaoAdicionar = document.getElementById("btn-adicionar");
const botaoAdicionarDigital = document.getElementById("btn-adicionar-digital");

const botaoFechar = document.getElementById("btn-fechar");
const botaoCancelar = document.getElementById("btn-cancelar");

const campoTitulo = document.getElementById("titulo");
const campoAutoria = document.getElementById("autoria");
const campoEditora = document.getElementById("editora");
const campoNota = document.getElementById("nota");
const campoCapa = document.getElementById("capa");
const campoGenero = document.getElementById("genero");
const campoStatus = document.getElementById("status");

// ========================================
// CONFIGURAÇÃO DAS DUAS ESTANTES
// ========================================

const estantes = {
    fisicos: {
        livros: [],
        quantidadeVisivel: 4,

        listar: listarLivros,
        cadastrar: cadastrarLivro,
        atualizar: atualizarLivro,
        excluir: excluirLivro,

        biblioteca: document.getElementById("biblioteca"),
        estado: document.getElementById("app-estado"),

        busca: document.getElementById("busca"),
        genero: document.getElementById("filtro-genero"),
        status: document.getElementById("filtro-status"),

        carregarMais: document.getElementById("btn-carregar-mais")
    },

    digitais: {
        livros: [],
        quantidadeVisivel: 4,

        listar: listarLivrosDigitais,
        cadastrar: cadastrarLivroDigital,
        atualizar: atualizarLivroDigital,
        excluir: excluirLivroDigital,

        biblioteca: document.getElementById("biblioteca-digital"),
        estado: document.getElementById("app-estado-digital"),

        busca: document.getElementById("busca-digital"),
        genero: document.getElementById("filtro-genero-digital"),
        status: document.getElementById("filtro-status-digital"),

        carregarMais: document.getElementById("btn-carregar-mais-digital")
    }
};

let estanteAtual = "fisicos";
let livroEmEdicao = null;

// ========================================
// FORMATAÇÃO DA NOTA
// ========================================

function formatarNota(nota) {
    if (nota === null || nota === undefined || nota === "") {
        return "Ainda não avaliado";
    }

    return `★ ${Number(nota).toFixed(1).replace(".", ",")}`;
}

// ========================================
// EXIBIR ESTADO DA ESTANTE
// ========================================

function exibirEstado(tipo, mensagem, permitirTentarNovamente = false) {
    const estado = estantes[tipo].estado;

    estado.innerHTML = "";

    const texto = document.createElement("span");
    texto.textContent = mensagem;

    estado.appendChild(texto);

    if (permitirTentarNovamente) {
        const botao = document.createElement("button");

        botao.type = "button";
        botao.textContent = "Tentar novamente";
        botao.className = "btn-tentar-novamente";

        botao.addEventListener("click", () => carregarLivros(tipo));

        estado.appendChild(botao);
    }
}

// ========================================
// CARREGAR LIVROS DA API
// ========================================

async function carregarLivros(tipo) {
    const estante = estantes[tipo];

    exibirEstado(tipo, "Carregando sua estante...");

    estante.biblioteca.innerHTML = "";
    estante.carregarMais.hidden = true;

    try {
        estante.livros = await estante.listar();

        atualizarFiltroGenero(tipo);
        renderizarLivros(tipo);

    } catch (erro) {
        console.error(erro);

        estante.biblioteca.innerHTML = "";

        exibirEstado(
            tipo,
            "Não foi possível carregar os livros. Verifique sua conexão com o servidor.",
            true
        );
    }
}

// ========================================
// ATUALIZAR FILTRO DE GÊNERO
// ========================================

function atualizarFiltroGenero(tipo) {
    const estante = estantes[tipo];

    const generoSelecionado = estante.genero.value;

    const generos = [
        ...new Set(estante.livros.map(livro => livro.genero))
    ].sort((a, b) => a.localeCompare(b, "pt-BR"));

    estante.genero.innerHTML =
        '<option value="">Todos os gêneros</option>';

    generos.forEach(genero => {
        const opcao = document.createElement("option");

        opcao.value = genero;
        opcao.textContent = genero;

        estante.genero.appendChild(opcao);
    });

    estante.genero.value = generos.includes(generoSelecionado)
        ? generoSelecionado
        : "";
}

// ========================================
// CRIAR CARD DO LIVRO
// ========================================

function criarCard(livro, tipo) {
    const card = document.createElement("article");

    card.className = tipo === "digitais"
        ? "card-livro card-digital"
        : "card-livro";

    // CAPA
    const imagem = document.createElement("img");

    imagem.className = "capa-livro";
    imagem.src = livro.capa;
    imagem.alt = `Capa do livro ${livro.titulo}`;

    imagem.onerror = () => {
        imagem.style.display = "none";
    };

    // INFORMAÇÕES
    const informacoes = document.createElement("div");

    informacoes.className = "conteudo-livro";

    const titulo = document.createElement("h3");

    titulo.textContent = livro.titulo;

    const autoria = document.createElement("p");

    autoria.className = "autoria-livro";
    autoria.textContent = livro.autoria;

    const editora = document.createElement("p");

    editora.className = "editora-livro";
    editora.textContent = livro.editora;

    const genero = document.createElement("p");

    genero.className = "genero-livro";
    genero.textContent = livro.genero;

    const nota = document.createElement("p");

    nota.className = "nota-livro";
    nota.textContent = formatarNota(livro.nota);

    // STATUS
    const status = document.createElement("span");

    status.className = `status-livro status-${livro.status
        .toLowerCase()
        .replaceAll(" ", "-")}`;

    status.dataset.status = livro.status;
    status.textContent = livro.status;

    // AÇÕES
    const acoes = document.createElement("div");

    acoes.className = "acoes-livro";

    const botaoEditar = document.createElement("button");

    botaoEditar.type = "button";
    botaoEditar.className = "btn-editar";
    botaoEditar.textContent = "Editar";

    botaoEditar.addEventListener("click", () => {
        editarLivro(livro, tipo);
    });

    const botaoExcluir = document.createElement("button");

    botaoExcluir.type = "button";
    botaoExcluir.className = "btn-excluir";
    botaoExcluir.textContent = "Excluir";

    botaoExcluir.addEventListener("click", () => {
        excluirLivroPorId(livro.id, tipo);
    });

    acoes.append(botaoEditar, botaoExcluir);

    informacoes.append(
        titulo,
        autoria,
        editora,
        genero,
        nota,
        status,
        acoes
    );

    card.append(imagem, informacoes);

    return card;
}

// ========================================
// FILTRAR E EXIBIR LIVROS
// ========================================

function renderizarLivros(tipo) {
    const estante = estantes[tipo];

    const termo = estante.busca.value.trim().toLowerCase();

    const generoSelecionado = estante.genero.value;
    const statusSelecionado = estante.status.value;

    const livrosFiltrados = estante.livros.filter(livro => {

        const correspondeBusca =
            livro.titulo.toLowerCase().includes(termo) ||
            livro.autoria.toLowerCase().includes(termo);

        const correspondeGenero =
            !generoSelecionado ||
            livro.genero === generoSelecionado;

        const correspondeStatus =
            !statusSelecionado ||
            livro.status === statusSelecionado;

        return (
            correspondeBusca &&
            correspondeGenero &&
            correspondeStatus
        );
    });

    estante.biblioteca.innerHTML = "";

    const livrosExibidos = livrosFiltrados.slice(
        0,
        estante.quantidadeVisivel
    );

    livrosExibidos.forEach(livro => {
        estante.biblioteca.appendChild(
            criarCard(livro, tipo)
        );
    });

    if (livrosFiltrados.length === 0) {

        const mensagem = estante.livros.length === 0
            ? "Sua estante ainda está vazia. Que tal adicionar seu primeiro livro?"
            : "Nenhum livro encontrado com esses filtros.";

        exibirEstado(tipo, mensagem);

    } else {

        exibirEstado(
            tipo,
            `${livrosFiltrados.length} livro(s) encontrado(s).`
        );
    }

    estante.carregarMais.hidden =
        livrosFiltrados.length <= estante.quantidadeVisivel;
}

// ========================================
// ABRIR FORMULÁRIO PARA CADASTRAR
// ========================================

function abrirFormulario(tipo) {
    estanteAtual = tipo;
    livroEmEdicao = null;

    formulario.reset();

    document.getElementById("modal-titulo").textContent =
        tipo === "digitais"
            ? "Adicionar livro digital"
            : "Adicionar livro";

    modal.showModal();
}

botaoAdicionar.addEventListener("click", () => {
    abrirFormulario("fisicos");
});

botaoAdicionarDigital.addEventListener("click", () => {
    abrirFormulario("digitais");
});

// ========================================
// CADASTRAR OU ATUALIZAR LIVRO
// ========================================

formulario.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const novoLivro = {
        titulo: campoTitulo.value.trim(),
        autoria: campoAutoria.value.trim(),
        editora: campoEditora.value.trim(),

        nota: campoNota.value === ""
            ? null
            : Number(campoNota.value),

        capa: campoCapa.value.trim(),
        genero: campoGenero.value,
        status: campoNota.value === ""
            ? campoStatus.value
            : "LIDO"
    };

    const estante = estantes[estanteAtual];

    const botaoSalvar = document.getElementById("btn-salvar");

    botaoSalvar.disabled = true;
    botaoSalvar.textContent = "Salvando...";

    try {

        if (livroEmEdicao !== null) {

            await estante.atualizar(
                livroEmEdicao,
                novoLivro
            );

        } else {

            await estante.cadastrar(novoLivro);
        }

        livroEmEdicao = null;

        formulario.reset();
        modal.close();

        estante.quantidadeVisivel = 4;

        await carregarLivros(estanteAtual);

    } catch (erro) {

        console.error(erro);

        alert(
            "Não foi possível salvar o livro. Verifique os dados e tente novamente."
        );

    } finally {

        botaoSalvar.disabled = false;
        botaoSalvar.textContent = "Salvar livro";
    }
});

// ========================================
// EDITAR LIVRO
// ========================================

function editarLivro(livro, tipo) {
    estanteAtual = tipo;
    livroEmEdicao = livro.id;

    document.getElementById("modal-titulo").textContent =
        tipo === "digitais"
            ? "Editar livro digital"
            : "Editar livro";

    campoTitulo.value = livro.titulo;
    campoAutoria.value = livro.autoria;
    campoEditora.value = livro.editora;
    campoNota.value = livro.nota ?? "";
    campoCapa.value = livro.capa;
    campoGenero.value = livro.genero;
    campoStatus.value = livro.status;

    modal.showModal();
}

// ========================================
// EXCLUIR LIVRO
// ========================================

async function excluirLivroPorId(id, tipo) {

    const confirmar = confirm(
        "Tem certeza de que deseja excluir este livro?"
    );

    if (!confirmar) return;

    try {

        await estantes[tipo].excluir(id);

        await carregarLivros(tipo);

    } catch (erro) {

        console.error(erro);

        alert("Não foi possível excluir o livro.");
    }
}

// ========================================
// FECHAR MODAL
// ========================================

function fecharModal() {
    livroEmEdicao = null;

    formulario.reset();

    modal.close();
}

botaoFechar.addEventListener("click", fecharModal);

botaoCancelar.addEventListener("click", fecharModal);

// ========================================
// BUSCA E FILTROS DAS DUAS ESTANTES
// ========================================

Object.entries(estantes).forEach(([tipo, estante]) => {

    estante.busca.addEventListener("input", () => {

        estante.quantidadeVisivel = 4;

        renderizarLivros(tipo);
    });

    estante.genero.addEventListener("change", () => {

        estante.quantidadeVisivel = 4;

        renderizarLivros(tipo);
    });

    estante.status.addEventListener("change", () => {

        estante.quantidadeVisivel = 4;

        renderizarLivros(tipo);
    });

    estante.carregarMais.addEventListener("click", () => {

        estante.quantidadeVisivel += 4;

        renderizarLivros(tipo);
    });
});

// ========================================
// INICIALIZAÇÃO DAS DUAS ESTANTES
// ========================================

carregarLivros("fisicos");

carregarLivros("digitais");