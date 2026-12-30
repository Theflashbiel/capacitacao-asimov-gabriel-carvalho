import 'dotenv/config'
import mongoose from 'mongoose';

export function conectar(): Promise<typeof mongoose> {
  const endereco = process.env['DATABASE'];

  if (!endereco) {
    return Promise.reject(new Error('Falta o DATABASE no arquivo .env'));
  }

  return mongoose.connect(endereco);
}