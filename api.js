const API_URL = "http://localhost:3000/api";
// ======================================
// FUNÇÃO AUXILIAR DE REQUISIÇÃO
// ======================================
async function requisicao(endereco, opcoes) {
    const resposta = await fetch(endereco, opcoes);
    if (!resposta.ok) {
        throw new Error(`Erro na requisição: ${resposta.status}`);
    }
    if (resposta.status === 204) {
        return undefined;
    }
    return resposta.json();
}
function opcoesJson(metodo, dados) {
    return {
        method: metodo,
        headers: {
            "Content-Type": "application/json"
        },
        body: dados ? JSON.stringify(dados) : undefined
    };
}
// ======================================
// LIVROS FÍSICOS
// ======================================
export async function listarLivros() {
    return requisicao(`${API_URL}/livros`);
}
export async function cadastrarLivro(dados) {
    return requisicao(`${API_URL}/livros`, opcoesJson("POST", dados));
}
export async function atualizarLivro(id, dados) {
    return requisicao(`${API_URL}/livros/${id}`, opcoesJson("PUT", dados));
}
export async function excluirLivro(id) {
    return requisicao(`${API_URL}/livros/${id}`, { method: "DELETE" });
}
// ======================================
// LIVROS DIGITAIS
// ======================================
export async function listarLivrosDigitais() {
    return requisicao(`${API_URL}/livros-digitais`);
}
export async function cadastrarLivroDigital(dados) {
    return requisicao(`${API_URL}/livros-digitais`, opcoesJson("POST", dados));
}
export async function atualizarLivroDigital(id, dados) {
    return requisicao(`${API_URL}/livros-digitais/${id}`, opcoesJson("PUT", dados));
}
export async function excluirLivroDigital(id) {
    return requisicao(`${API_URL}/livros-digitais/${id}`, { method: "DELETE" });
}
