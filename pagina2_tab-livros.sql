CREATE TABLE livros (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(200) NOT NULL,
    autoria VARCHAR(200) NOT NULL,
    editora VARCHAR(150) NOT NULL,
    nota NUMERIC(2,1) NOT NULL CHECK (nota >= 0 AND nota <= 5),
    capa VARCHAR(255) NOT NULL
);



ALTER TABLE livros
ADD COLUMN status VARCHAR(20) NOT NULL DEFAULT 'QUERO LER'
CHECK (status IN ('LIDO', 'EM LEITURA', 'QUERO LER', 'PAUSADO'));

ALTER TABLE livros
ADD COLUMN genero VARCHAR(100) NOT NULL DEFAULT 'Outros';


ALTER TABLE livros
ALTER COLUMN nota DROP NOT NULL;



INSERT INTO livros
(titulo, autoria, editora, nota, capa, status, genero)
VALUES
(
    'O Retrato de Dorian Gray',
    'Oscar Wilde',
    'Landmark',
    NULL,
    'capas/p0002.jpg',
    'QUERO LER',
    'Ficção'
),
(
    'Antígona',
    'Sófocles',
    'L&PM',
    NULL,
    'capas/p0003.jpg',
    'QUERO LER',
    'Ficção'
),
(
    'Terra-Mundo',
    'Malcolm Ferdinand',
    'Ubu',
    NULL,
    'capas/p0004.jpg',
    'QUERO LER',
    'Outros'
),
(
    'Fundamentos da Arquitetura de Software',
    'Mark Richards e Neal Ford',
    'O''Reilly',
    NULL,
    'capas/p0005.jpg',
    'QUERO LER',
    'Outros'
),
(
    'A Revolução Molecular',
    'Félix Guattari',
    'Ubu',
    NULL,
    'capas/p0006.jpg',
    'QUERO LER',
    'Outros'
),
(
    'O que é a Crítica?',
    'Michel Foucault',
    'Ubu',
    NULL,
    'capas/p0007.jpg',
    'QUERO LER',
    'Outros'
),
(
    'Os Sofrimentos do Jovem Werther',
    'Goethe',
    'L&PM',
    NULL,
    'capas/p0008.jpg',
    'QUERO LER',
    'Ficção'
),
(
    'Estrada para Lugar Nenhum',
    'Paris Marx',
    'Ubu',
    NULL,
    'capas/p0009.jpg',
    'QUERO LER',
    'Outros'
),
(
    'Ecologias de crise: Uma teoria cibernética da radicalização',
    'Letícia Cesarino',
    'Ubu',
    NULL,
    'capas/p0010.jpg',
    'QUERO LER',
    'Outros'
),
(
    'Ética na Inteligência Artificial',
    'Mark Coeckelbergh',
    'Ubu',
    NULL,
    'capas/p0011.jpg',
    'QUERO LER',
    'Outros'
),
(
    'Política dos algoritmos: Instituições e as transformações da vida social',
    'Ricardo F. Mendonça, Fernando Filgueiras e Virgílio Almeida',
    'Ubu',
    NULL,
    'capas/p0012.jpg',
    'QUERO LER',
    'Outros'
);


SELECT * FROM livros;