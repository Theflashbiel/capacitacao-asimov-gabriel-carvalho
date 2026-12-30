import mongoose from 'mongoose';
import { conectar } from '../config/config.ts';

conectar().then(() => {
  console.log('Banco conectado!');
}).catch((erro: Error) => {
  console.log('Não conectou:', erro.message);
}).finally(() => {
  mongoose.disconnect();
});