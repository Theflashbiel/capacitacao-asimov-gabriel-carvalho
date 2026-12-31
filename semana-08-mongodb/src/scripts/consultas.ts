import mongoose from 'mongoose';
import { conectar } from '../config/config.ts';
import { animesCurtosOuRecentes, animesPorGeneros, animesPorPeriodo, animesSemDublagem, comentariosPopulares, episodiosMaisComentados,} from '../services/consultas-service.ts';

  conectar().then(() => {
    return animesPorGeneros(['Comédia', 'Mistério']);
  }).then((animes) => {
    console.log('\nAnimes de Comédia ou Mistério:');
    animes.forEach((a) => console.log(`  ${a.titulo} - (${a.generos.join(', ')})`));

    return animesPorPeriodo(2010, 2020);
  }).then((animes) => {
    console.log('\nAnimes de 2010 a 2020:');
    animes.forEach((a) => console.log(`  ${a.ano} - ${a.titulo}`));

    return animesSemDublagem('português (Brasil)');
  }).then((animes) => {
    console.log('\nAnimes sem dublagem em português:');
    animes.forEach((a) => console.log(`  ${a.titulo}`));

    return animesCurtosOuRecentes(12, 2023);
  }).then((animes) => {
    console.log('\nAnimes com até 12 episódios ou lançados até 2023:');
    animes.forEach((a) => console.log(`  ${a.titulo} - (${a.episodios} episódios, ${a.ano})`));

    return comentariosPopulares(50);
  }).then((comentarios) => {
    console.log('\n Comentários sem spoiler com 50 curtidas ou mais:');
    comentarios.forEach((c) => console.log(`  ${c.anime.titulo} - ${c.texto} (${c.curtidas})`));

    return episodiosMaisComentados(5);
  }).then((episodios) => {
    console.log('\nEpisódios mais comentados com 5 curtidas ou mais:');
    console.table(episodios);
  }).catch((erro: Error) => {
    console.log('Deu erro:', erro.message);
  }).finally(() => {
    mongoose.disconnect();
  });