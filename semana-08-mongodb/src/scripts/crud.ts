import mongoose from 'mongoose';
import { conectar } from '../config/config.ts';
import { AnimeModel } from '../models/anime-model.ts';
import { UsuarioModel } from '../models/usuario-model.ts';
import { apagarComentario, criarComentario, curtirComentario, editarComentario, listaComentarios} from '../services/comentario-service.ts';


conectar().then(() => {
    return Promise.all([
        UsuarioModel.findOne({ nome: 'Gabriel' }).orFail(new Error('Rode o seeds.ts antes')),
        AnimeModel.findOne({ titulo: 'Death Note' }).orFail(new Error('Rode o seeds.ts antes')),
    ]);
    }).then(([usuario, anime]) => {
        return criarComentario({
        usuario: usuario._id,
        anime: anime._id,
        episodio: 25,
        texto: 'Comentário de teste',
    });
    }).then((comentario) => {
        console.log('CREATE:', comentario.texto);
        return editarComentario(comentario._id, 'Deveria ter acabado aqui, mataram o anime desse jeito');
    }).then((comentario) => {
        console.log('UPDATE (texto):', comentario.texto);
        return curtirComentario(comentario._id);
    }).then((comentario) => {
        console.log('UPDATE (curtidas):', comentario.curtidas);

        return listaComentarios(comentario.anime, comentario.episodio).then((lista) => {
            console.log('READ: comentários do episódio', comentario.episodio);
            lista.forEach((c) => {
            console.log(`  ${c.anime.titulo} - ${c.usuario.nome}: ${c.texto} (${c.curtidas} curtidas)`);
        });
        return apagarComentario(comentario._id);
    });
    }).then((comentario) => {
        console.log('DELETE:', comentario.texto);
    }).catch((erro: Error) => {
        console.log('Deu erro:', erro.message);
    }).finally(() => {
        mongoose.disconnect();
    });