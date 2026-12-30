export interface Estudio {
  nome: string;
  pais: string;
}

export interface Anime {
  titulo: string;
  generos: string[];
  episodios: number;
  ano: number;
  dublagens: string[];
  estudio: Estudio;
}