import type { Types } from 'mongoose';

export interface Avaliacao {
  usuario: Types.ObjectId;
  anime: Types.ObjectId;
  nota: number;
  criadoEm: Date;
}