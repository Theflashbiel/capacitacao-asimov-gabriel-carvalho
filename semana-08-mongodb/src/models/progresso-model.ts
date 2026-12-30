import mongoose from 'mongoose';
import type { Progresso } from '../interfaces/progresso-interface.ts';

const progressoSchema = new mongoose.Schema<Progresso>({

  usuario: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
  anime: { type: mongoose.Schema.Types.ObjectId, ref: 'Anime', required: true },
  episodioAtual: { type: Number, default: 1, min: [1, 'O primeiro episódio é o 1'] },
  atualizadoEm: { type: Date, default: Date.now },
  
});

progressoSchema.index({ usuario: 1, anime: 1 }, { unique: true });

export const ProgressoModel = mongoose.model('Progresso', progressoSchema, 'progressos');