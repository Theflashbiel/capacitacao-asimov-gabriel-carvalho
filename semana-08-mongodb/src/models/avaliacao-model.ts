import mongoose from "mongoose";
import type { Usuario } from "../interfaces/usuario-interface.ts";
import type { Avaliacao } from "../interfaces/avaliacao-interface.ts";

const avaliacaoSchema = new mongoose.Schema<Avaliacao>({

    usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    anime: { type: mongoose.Schema.Types.ObjectId, ref: 'Anime', required: true },
    nota: {
        type: Number,
        required: [true, 'Dê uma nota'],
        min: [1, 'A menor nota é 1'],
        max: [5, 'A maior nota é 5'],
    },
  criadoEm: { type: Date, default: Date.now },
});

avaliacaoSchema.index({ usuario: 1, anime: 1 }, { unique: true });

export const AvaliacaoModel = mongoose.model('Avaliacao', avaliacaoSchema, 'avaliacoes');