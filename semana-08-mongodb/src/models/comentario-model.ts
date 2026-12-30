import mongoose from "mongoose";
import type { Comentario } from "../interfaces/comentario-interface.ts";

const comentarioSchema = new mongoose.Schema<Comentario>({

    usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    anime: { type: mongoose.Schema.Types.ObjectId, ref: 'Anime', required: true },
    episodio: {
        type: Number,
        required: [true, 'Diga qual é o episódio'],
        min: [1, 'O primeiro episódio é o 1'],
    },
    texto: {
        type: String,
        required: [true, 'O comentário está vazio'],
        trim: true,
        maxlength: [500, 'O comentário pode ter até 500 letras'],
    },
    spoiler: { type: Boolean, default: false },
    curtidas: { type: Number, default: 0, min: 0 },
    comentadoEm: { type: Date, default: Date.now },


});

comentarioSchema.index({ anime: 1, episodio: 1, curtidas: -1 });
export const ComentarioModel = mongoose.model('Comentario', comentarioSchema, 'comentarios');