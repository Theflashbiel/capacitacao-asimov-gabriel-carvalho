import type { Types } from 'mongoose';

export interface Usuario {
  nome: string;
  email: string;
  minhaLista: Types.ObjectId[];
  criadoEm: Date;
}