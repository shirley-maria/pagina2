
const API_URL = "http://localhost:3000/api";

export type StatusLivro =
  | "LIDO"
  | "EM LEITURA"
  | "QUERO LER"
  | "PAUSADO";

export interface Livro {
  id: number;
  titulo: string;
  autoria: string;
  editora: string;
  nota: number | null;
  capa: string;
  status: StatusLivro;
  genero: string;
}

export type NovoLivro = Omit<Livro, "id">;
export type AtualizacaoLivro = Partial<Omit<Livro, "id">>;

// ======================================
// FUNÇÃO AUXILIAR DE REQUISIÇÃO
// ======================================

async function requisicao<T>(
  endereco: string,
  opcoes?: RequestInit
): Promise<T> {
  const resposta = await fetch(endereco, opcoes);

  if (!resposta.ok) {
    throw new Error(`Erro na requisição: ${resposta.status}`);
  }

  if (resposta.status === 204) {
    return undefined as T;
  }

  return resposta.json() as Promise<T>;
}

function opcoesJson(
  metodo: string,
  dados?: NovoLivro | AtualizacaoLivro
): RequestInit {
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

export async function listarLivros(): Promise<Livro[]> {
  return requisicao<Livro[]>(`${API_URL}/livros`);
}

export async function cadastrarLivro(dados: NovoLivro): Promise<Livro> {
  return requisicao<Livro>(
    `${API_URL}/livros`,
    opcoesJson("POST", dados)
  );
}

export async function atualizarLivro(
  id: number,
  dados: AtualizacaoLivro
): Promise<Livro> {
  return requisicao<Livro>(
    `${API_URL}/livros/${id}`,
    opcoesJson("PUT", dados)
  );
}

export async function excluirLivro(id: number): Promise<void> {
  return requisicao<void>(
    `${API_URL}/livros/${id}`,
    { method: "DELETE" }
  );
}

// ======================================
// LIVROS DIGITAIS
// ======================================

export async function listarLivrosDigitais(): Promise<Livro[]> {
  return requisicao<Livro[]>(`${API_URL}/livros-digitais`);
}

export async function cadastrarLivroDigital(
  dados: NovoLivro
): Promise<Livro> {
  return requisicao<Livro>(
    `${API_URL}/livros-digitais`,
    opcoesJson("POST", dados)
  );
}

export async function atualizarLivroDigital(
  id: number,
  dados: AtualizacaoLivro
): Promise<Livro> {
  return requisicao<Livro>(
    `${API_URL}/livros-digitais/${id}`,
    opcoesJson("PUT", dados)
  );
}

export async function excluirLivroDigital(id: number): Promise<void> {
  return requisicao<void>(
    `${API_URL}/livros-digitais/${id}`,
    { method: "DELETE" }
  );
}
