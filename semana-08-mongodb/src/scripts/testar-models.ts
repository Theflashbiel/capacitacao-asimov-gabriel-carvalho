import {AnimeModel} from "../models/anime-model.ts";

const correto = new AnimeModel({
  titulo: 'Death Note',
  generos: ['Mistério', 'Sobrenatural', 'Psicológico'],
    episodios: 37,
  ano: 2006,
  dublagens: ['japonês', 'português (Brasil)', 'inglês', 'espanhol', 'chinês', 'coreano'],
  estudio: {nome: 'Madhouse', pais: 'Japão'},
});

const errado = new AnimeModel({
  titulo: 'Death Note',
  generos: [],
    episodios: 0,
    ano: 2000,
    dublagens: ['ptbr'],
    estudio: {nome: '', pais: 'Japão'},
});

correto.validate().then(() => {
  console.log('Anime correto validado com sucesso');
}).catch((erro) => {
  console.log('Erro ao validar anime correto:', erro.message);
});
errado.validate().then(() => {
  console.log('Anime errado validado com sucesso');
}).catch((erro) => {
  console.log('Erro ao validar anime errado:', erro.message);
});