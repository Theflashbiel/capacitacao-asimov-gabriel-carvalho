import type { Types } from 'mongoose';

export interface Comentario {
  usuario: Types.ObjectId;
  anime: Types.ObjectId;
  episodio: number;
  texto: string;
  spoiler: boolean;
  curtidas: number;
  comentadoEm: Date;
}