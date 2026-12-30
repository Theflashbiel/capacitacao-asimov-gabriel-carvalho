import mongoose from 'mongoose';
import type { Anime, Estudio } from '../interfaces/anime-interface.ts';

const estudioSchema = new mongoose.Schema<Estudio>({
  nome: { type: String, required: [true, 'O nome é obrigatório do estudio'], trim: true },
  pais: { type: String, default: 'Japão' },
}, { _id: false });

const animeSchema = new mongoose.Schema<Anime>({
  titulo: {
    type: String,
    required: [true, 'O anime precisa de um título'],
    unique: true,
    trim: true,
  },
  generos: {
    type: [String],
    validate: {
      validator: (lista: string[]) => lista.length > 0,
      message: 'Coloque pelo menos um gênero',
    },
  },
  episodios: {
    type: Number,
    required: [true, 'Diga quantos episódios tem'],
    min: [1, 'Precisa ter pelo menos 1 episódio'],
  },
  ano: { type: Number, required: [true, 'Diga o ano'], min: [1960, 'Ano muito antigo'] },
  dublagens: {
    type: [String],
    enum: {
      values: ['japonês', 'português (Brasil)', 'inglês', 'espanhol', 'chinês', 'coreano'],
      message: 'A língua {VALUE} não é aceita',
    },
  },
  estudio: { type: estudioSchema, required: [true, 'O anime precisa de um estúdio'] },
});

animeSchema.index({ generos: 1 });

export const AnimeModel = mongoose.model('Anime', animeSchema, 'animes');