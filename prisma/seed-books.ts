import { db } from "../src/prisma/db";

const books = [
  {
    name: "A Cartógrafa das Estrelas",
    price: 59.9,
    content:
      "Quando mapas celestes começam a mudar sozinhos, uma jovem aprendiz de cartógrafa parte em busca da constelação que desapareceu dos registros. Uma fantasia sobre coragem, memória e os caminhos que escolhemos seguir.",
  },
  {
    name: "O Último Farol de Aramar",
    price: 49.9,
    content:
      "Em uma vila costeira coberta por neblina, o farol volta a acender depois de vinte anos. A restauradora Lia encontra mensagens escondidas em suas paredes e descobre que alguém ainda espera por uma resposta.",
  },
  {
    name: "A Biblioteca das Horas Perdidas",
    price: 54.9,
    content:
      "Entre livros sem título, um bibliotecário encontra horas que desapareceram da vida de seus visitantes. Para devolvê-las, ele precisa compreender as histórias que cada pessoa deixou inacabadas.",
  },
  {
    name: "Jardim de Vidro",
    price: 44.9,
    content:
      "Após herdar uma estufa abandonada, Mara encontra plantas que florescem apenas quando alguém conta uma lembrança verdadeira. Ao cuidar do jardim, ela se aproxima de uma família que nunca conheceu por inteiro.",
  },
  {
    name: "As Cartas do Inverno",
    price: 39.9,
    content:
      "Uma caixa de cartas não enviadas une duas pessoas em épocas diferentes. A cada inverno, novas páginas aparecem, revelando uma história de afeto, escolhas difíceis e recomeços.",
  },
  {
    name: "Cidade de Sal e Névoa",
    price: 64.9,
    content:
      "Em uma cidade portuária onde as ruas mudam de lugar durante a noite, um jovem mensageiro recebe a tarefa de entregar uma carta sem remetente. A busca o conduz a bairros esquecidos e a um segredo que mantém a cidade de pé.",
  },
];

async function main() {
  let inserted = 0;

  for (const book of books) {
    const existing = await db.orm.public.Post
      .with((posts) => posts.where((post) => post.name.eq(book.name)))
      .first();

    if (existing) {
      continue;
    }

    await db.orm.public.Post.create(book);
    inserted += 1;
  }

  console.log(`Seed concluída: ${inserted} livro(s) inserido(s).`);
}

main().catch((error: unknown) => {
  console.error("Falha ao inserir livros de demonstração:", error);
  process.exitCode = 1;
});
