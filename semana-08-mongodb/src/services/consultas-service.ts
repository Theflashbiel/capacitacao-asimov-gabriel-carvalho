import type { Anime } from '../interfaces/anime-interface.ts';
import type { EpisodioComentado } from '../interfaces/episodio-comentado-interface.ts';
import { AnimeModel } from '../models/anime-model.ts';
import { ComentarioModel } from '../models/comentario-model.ts';


export function animesPorGeneros(generos: string[]) {
  return AnimeModel.find({ generos: { $in: generos } });
}

export function animesPorPeriodo(inicio: number, fim: number) {
  return AnimeModel.find({ ano: { $gte: inicio, $lte: fim } }).sort({ ano: 1 });
}

export function animesSemDublagem(lingua: string) {
  return AnimeModel.find({ dublagens: { $ne: lingua } });
}

export function animesCurtosOuRecentes(maxEpisodios: number, ano: number) {
  return AnimeModel.find({
    $or: [{ episodios: { $lte: maxEpisodios } }, { ano: { $gte: ano } }],
  });
}

export function comentariosPopulares(minCurtidas: number) {
  return ComentarioModel.find({ spoiler: false, curtidas: { $gte: minCurtidas } })
    .sort({ curtidas: -1 })
    .populate<{ anime: Anime }>('anime');
}

export function episodiosMaisComentados(minCurtidas: number) {
  return ComentarioModel.aggregate<EpisodioComentado>([
    { $match: { curtidas: { $gte: minCurtidas } } },
    {
      $group: {
        _id: { anime: '$anime', episodio: '$episodio' },
        comentarios: { $sum: 1 },
        curtidas: { $sum: '$curtidas' },
      },
    },
    { $sort: { comentarios: -1, curtidas: -1 } },
    { $lookup: { from: 'animes', localField: '_id.anime', foreignField: '_id', as: 'anime' } },
    { $unwind: '$anime' },
    {
      $project: {
        _id: 0,
        anime: '$anime.titulo',
        episodio: '$_id.episodio',
        comentarios: 1,
        curtidas: 1,
      },
    },
  ]);
}