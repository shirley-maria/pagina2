
import express, { type Request, type Response } from "express";
import { pool } from "./conexao.js";

const app = express();
const PORTA = 3000;

app.use(express.json());
app.use(express.static("."));

type StatusLivro = "LIDO" | "EM LEITURA" | "QUERO LER" | "PAUSADO";

interface Livro {
  id: number;
  titulo: string;
  autoria: string;
  editora: string;
  nota: number | null;
  capa: string;
  status: StatusLivro;
  genero: string;
}

type NovoLivro = Omit<Livro, "id">;
type AtualizacaoLivro = Partial<Omit<Livro, "id">>;

const statusPermitidos: StatusLivro[] = [
  "LIDO",
  "EM LEITURA",
  "QUERO LER",
  "PAUSADO"
];

function validarLivro(livro: NovoLivro): string | null {
  if (
    !livro.titulo ||
    !livro.autoria ||
    !livro.editora ||
    !livro.capa ||
    !livro.genero ||
    !livro.status
  ) {
    return "Preencha todos os campos obrigatórios.";
  }

  if (!statusPermitidos.includes(livro.status)) {
    return "Status inválido.";
  }

  if (
    livro.nota !== null &&
    (!Number.isFinite(livro.nota) || livro.nota < 0 || livro.nota > 5)
  ) {
    return "A nota deve estar entre 0 e 5.";
  }

  return null;
}

function aguardarUmSegundo(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 1000));
}

// ======================================
// LIVROS FÍSICOS — POSTGRESQL
// ======================================

// LISTAR
app.get("/api/livros", async (_req: Request, res: Response) => {
  try {
    await aguardarUmSegundo();

    const resultado = await pool.query<Livro>(
      "SELECT * FROM livros ORDER BY id"
    );

    return res.json(resultado.rows);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ erro: "Erro ao listar livros." });
  }
});

// CADASTRAR
app.post(
  "/api/livros",
  async (req: Request<Record<string, never>, unknown, NovoLivro>, res: Response) => {
    try {
      const dados = req.body;
      const erroValidacao = validarLivro(dados);

      if (erroValidacao) {
        return res.status(400).json({ erro: erroValidacao });
      }

      const resultado = await pool.query<Livro>(
        `INSERT INTO livros
        (titulo, autoria, editora, nota, capa, status, genero)
        VALUES ($1, $2, $3, $4, $5, $6, $7)
        RETURNING *`,
        [
          dados.titulo,
          dados.autoria,
          dados.editora,
          dados.nota,
          dados.capa,
          dados.status,
          dados.genero
        ]
      );

      return res.status(201).json(resultado.rows[0]);
    } catch (erro) {
      console.error(erro);
      return res.status(500).json({ erro: "Erro ao cadastrar livro." });
    }
  }
);

// ATUALIZAR PARCIALMENTE
app.put(
  "/api/livros/:id",
  async (req: Request<{ id: string }, unknown, AtualizacaoLivro>, res: Response) => {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ erro: "ID inválido." });
      }

      const atual = await pool.query<Livro>(
        "SELECT * FROM livros WHERE id = $1",
        [id]
      );

      if (atual.rows.length === 0) {
        return res.status(404).json({ erro: "Livro não encontrado." });
      }

      const livroAtualizado: Livro = {
        ...atual.rows[0],
        ...req.body
      };

      const erroValidacao = validarLivro({
        titulo: livroAtualizado.titulo,
        autoria: livroAtualizado.autoria,
        editora: livroAtualizado.editora,
        nota: livroAtualizado.nota,
        capa: livroAtualizado.capa,
        status: livroAtualizado.status,
        genero: livroAtualizado.genero
      });

      if (erroValidacao) {
        return res.status(400).json({ erro: erroValidacao });
      }

      const resultado = await pool.query<Livro>(
        `UPDATE livros
        SET titulo = $1, autoria = $2, editora = $3,
            nota = $4, capa = $5, status = $6, genero = $7
        WHERE id = $8
        RETURNING *`,
        [
          livroAtualizado.titulo,
          livroAtualizado.autoria,
          livroAtualizado.editora,
          livroAtualizado.nota,
          livroAtualizado.capa,
          livroAtualizado.status,
          livroAtualizado.genero,
          id
        ]
      );

      return res.status(200).json(resultado.rows[0]);
    } catch (erro) {
      console.error(erro);
      return res.status(500).json({ erro: "Erro ao atualizar livro." });
    }
  }
);

// EXCLUIR
app.delete(
  "/api/livros/:id",
  async (req: Request<{ id: string }>, res: Response) => {
    try {
      const id = Number(req.params.id);

      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ erro: "ID inválido." });
      }

      const resultado = await pool.query(
        "DELETE FROM livros WHERE id = $1 RETURNING id",
        [id]
      );

      if (resultado.rows.length === 0) {
        return res.status(404).json({ erro: "Livro não encontrado." });
      }

      return res.status(204).send();
    } catch (erro) {
      console.error(erro);
      return res.status(500).json({ erro: "Erro ao excluir livro." });
    }
  }
);

// ======================================
// LIVROS DIGITAIS — ARRAY EM MEMÓRIA
// ======================================

const livrosDigitais: Livro[] = [
  {
    id: 1,
    titulo: "Dom Casmurro",
    autoria: "Machado de Assis",
    editora: "Domínio Público",
    nota: null,
    capa: "capas/dom-casmurro.jpg",
    status: "QUERO LER",
    genero: "Ficção"
  },
  {
    id: 2,
    titulo: "A Metamorfose",
    autoria: "Franz Kafka",
    editora: "Domínio Público",
    nota: null,
    capa: "capas/a-metamorfose.jpg",
    status: "QUERO LER",
    genero: "Ficção"
  }
];

let proximoIdDigital = 3;

// LISTAR
app.get("/api/livros-digitais", async (_req: Request, res: Response) => {
  await aguardarUmSegundo();
  return res.json(livrosDigitais);
});

// CADASTRAR
app.post(
  "/api/livros-digitais",
  (req: Request<Record<string, never>, unknown, NovoLivro>, res: Response) => {
    const dados = req.body;
    const erroValidacao = validarLivro(dados);

    if (erroValidacao) {
      return res.status(400).json({ erro: erroValidacao });
    }

    const novoLivro: Livro = {
      id: proximoIdDigital++,
      ...dados
    };

    livrosDigitais.push(novoLivro);

    return res.status(201).json(novoLivro);
  }
);

// ATUALIZAR PARCIALMENTE
app.put(
  "/api/livros-digitais/:id",
  (
    req: Request<{ id: string }, unknown, AtualizacaoLivro>,
    res: Response
  ) => {
    const id = Number(req.params.id);
    const indice = livrosDigitais.findIndex((livro) => livro.id === id);

    if (indice === -1) {
      return res.status(404).json({ erro: "Livro digital não encontrado." });
    }

    const livroAtualizado: Livro = {
      ...livrosDigitais[indice],
      ...req.body,
      id
    };

    const erroValidacao = validarLivro({
      titulo: livroAtualizado.titulo,
      autoria: livroAtualizado.autoria,
      editora: livroAtualizado.editora,
      nota: livroAtualizado.nota,
      capa: livroAtualizado.capa,
      status: livroAtualizado.status,
      genero: livroAtualizado.genero
    });

    if (erroValidacao) {
      return res.status(400).json({ erro: erroValidacao });
    }

    livrosDigitais[indice] = livroAtualizado;

    return res.status(200).json(livroAtualizado);
  }
);

// EXCLUIR
app.delete(
  "/api/livros-digitais/:id",
  (req: Request<{ id: string }>, res: Response) => {
    const id = Number(req.params.id);
    const indice = livrosDigitais.findIndex((livro) => livro.id === id);

    if (indice === -1) {
      return res.status(404).json({ erro: "Livro digital não encontrado." });
    }

    livrosDigitais.splice(indice, 1);

    return res.status(204).send();
  }
);

app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
