import mongoose from "mongoose";
import type { Usuario } from "../interfaces/usuario-interface.ts";

const usuarioSchema = new mongoose.Schema<Usuario>({
    nome: {type:String, required: [true, "O nome é obrigatório"], trim: true},
    email: {type:String, required: [true, "O email é obrigatório"], trim: true, unique: true, lowercase: true, 
            match: [/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, "O email deve ser válido"]},
    minhaLista: [{type: mongoose.Schema.Types.ObjectId, ref: "Anime"}],
    criadoEm: {type: Date, default: Date.now}

});

export const UsuarioModel = mongoose.model('Usuario', usuarioSchema, 'usuarios');
