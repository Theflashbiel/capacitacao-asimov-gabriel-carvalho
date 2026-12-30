import type { Types } from "mongoose";
import type { Comentario } from "../interfaces/comentario-interface.ts";
import { ComentarioModel } from "../models/comentario-model.ts";
import type { Anime } from "../interfaces/anime-interface.ts";
import type { Usuario } from "../interfaces/usuario-interface.ts";

type NovoComentario = Pick<Comentario, "usuario" | "anime" | "episodio" | "texto">;

export function criarComentario(dados: NovoComentario) {
  return ComentarioModel.create(dados);
}

export function listaComentarios(anime: Types.ObjectId, episodio: number) {
  return ComentarioModel.find({ anime, episodio })
    .sort({ curtidas: -1 })
    .populate<{ usuario: Usuario }>('usuario')
    .populate<{ anime: Anime }>('anime');
}

export function editarComentario(id: Types.ObjectId, texto: string) {
  return ComentarioModel.findByIdAndUpdate(
    id,
    { $set: { texto } },
    { returnDocument: 'after', runValidators: true },
  ).orFail(new Error('Comentário não encontrado'));
}

export function curtirComentario(id: Types.ObjectId) {
  return ComentarioModel.findByIdAndUpdate(
    id,
    { $inc: { curtidas: 1 } },
    { returnDocument: 'after' },
  ).orFail(new Error('Comentário não encontrado'));
}

export function apagarComentario(id: Types.ObjectId) {
  return ComentarioModel.findByIdAndDelete(id).orFail(new Error('Comentário não encontrado'));
}