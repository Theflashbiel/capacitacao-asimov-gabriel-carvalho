import type { Types } from 'mongoose';

export interface Progresso {
  usuario: Types.ObjectId;
  anime: Types.ObjectId;
  episodioAtual: number;
  atualizadoEm: Date;
}