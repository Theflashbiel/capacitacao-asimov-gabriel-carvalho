import mongoose from "mongoose";
import {conectar} from "../config/config.ts";
import {AnimeModel} from "../models/anime-model.ts";
import {UsuarioModel} from "../models/usuario-model.ts";
import {ComentarioModel} from "../models/comentario-model.ts";
import {AvaliacaoModel} from "../models/avaliacao-model.ts";
import {ProgressoModel} from "../models/progresso-model.ts";


    const deathNote = new AnimeModel({
        titulo: 'Death Note',
        generos: ['Mistério', 'Sobrenatural', 'Psicológico'],
        episodios: 37,
        ano: 2006,
        dublagens: ['japonês', 'português (Brasil)', 'inglês'],
        estudio: {nome: 'Madhouse', pais: 'Japão'},
    });

    const nogamenoLife = new AnimeModel({
        titulo: 'No Game No Life',
        generos: ['Aventura', 'Comédia', 'Fantasia'],
        episodios: 12,
        ano: 2014,
        dublagens: ['japonês', 'português (Brasil)', 'inglês'],
        estudio: {nome: 'Madhouse', pais: 'Japão'},
    });

    const swordArtOnline = new AnimeModel({
        titulo: 'Sword Art Online',
        generos: ['Ação', 'Aventura', 'Fantasia'],
        episodios: 104,
        ano: 2012,
        dublagens: ['japonês', 'português (Brasil)', 'inglês'],
        estudio: {nome: 'A-1 Pictures', pais: 'Japão'},
    });

    const soloLeveling = new AnimeModel({
        titulo: 'Solo Leveling',
        generos: ['Ação', 'Aventura', 'Fantasia'],
        episodios: 26,
        ano: 2024,
        dublagens: ['japonês', 'português (Brasil)', 'inglês', 'espanhol', 'chinês', 'coreano'],
        estudio: {nome: 'A-1 Pictures', pais: 'Japão'},
    });

    const fullmetalAlchemist = new AnimeModel({
        titulo: 'Fullmetal Alchemist: Brotherhood',
        generos: ['Ação', 'Aventura', 'Fantasia'],
        episodios: 64,
        ano: 2009,
        dublagens: ['japonês', 'português (Brasil)', 'inglês'],
        estudio: {nome: 'Bones', pais: 'Japão'},
    });

    const frieren = new AnimeModel({
        titulo: 'Frieren: Beyond Journeys End',
        generos: ['Ação', 'Aventura', 'Fantasia'],
        episodios: 38,
        ano: 2023,
        dublagens: ['japonês', 'português (Brasil)', 'inglês'],
        estudio:{nome: 'Madhouse', pais: 'Japão'},
    });

    const fateStayNight = new AnimeModel({
        titulo: 'Fate/stay night: Unlimited Blade Works',
        generos: ['Ação', 'Aventura', 'Fantasia'],
        episodios: 26,
        ano: 2014,
        dublagens: ['japonês','inglês'],
        estudio:{nome: 'ufotable', pais: 'Japão'},
    });

    const gabriel = new UsuarioModel({
        nome: 'Gabriel',
        email: 'gabriel@exemplo.com',
        minhaLista: [deathNote._id, nogamenoLife._id, swordArtOnline._id, soloLeveling._id, fullmetalAlchemist._id, frieren._id, fateStayNight._id],
    });

    const lucas = new UsuarioModel({
        nome: 'Lucas',
        email: 'lucas@exemplo.com',
        minhaLista: [deathNote._id,fateStayNight._id],
    });

    const carlos = new UsuarioModel({
        nome: 'Carlos',
        email: 'carlos@exemplo.com',
        minhaLista: [fullmetalAlchemist._id],
    });
    
    const avaliacoes = [
        {usuario: gabriel._id, anime: deathNote._id, nota: 3},
        {usuario: gabriel._id, anime: nogamenoLife._id, nota: 5},
        {usuario: gabriel._id, anime: swordArtOnline._id, nota: 5},
        {usuario: gabriel._id, anime: soloLeveling._id, nota: 4},
        {usuario: gabriel._id, anime: fullmetalAlchemist._id, nota: 5},
        {usuario: gabriel._id, anime: frieren._id, nota: 4},
        {usuario: gabriel._id, anime: fateStayNight._id, nota: 4},
        {usuario: lucas._id, anime: deathNote._id, nota: 5},
        {usuario: lucas._id, anime: fateStayNight._id, nota: 3},
        {usuario: carlos._id, anime: fullmetalAlchemist._id, nota: 5},
    ];

    const progressos = [
        {usuario: gabriel._id, anime: deathNote._id, episodioAtual: 25},
        {usuario: gabriel._id, anime: nogamenoLife._id, episodioAtual: 12},
        {usuario: gabriel._id, anime: swordArtOnline._id, episodioAtual: 104},
        {usuario: gabriel._id, anime: soloLeveling._id, episodioAtual: 26},
        {usuario: gabriel._id, anime: fullmetalAlchemist._id, episodioAtual: 64},
        {usuario: gabriel._id, anime: frieren._id, episodioAtual: 38},
        {usuario: gabriel._id, anime: fateStayNight._id, episodioAtual: 26},
        {usuario: lucas._id, anime: deathNote._id, episodioAtual: 37},
        {usuario: lucas._id, anime: fateStayNight._id, episodioAtual: 13},
        {usuario: carlos._id, anime: fullmetalAlchemist._id, episodioAtual: 64},

    ]

    const comentarios = [
        {usuario: gabriel._id, anime: deathNote._id, episodio: 1, texto: 'Parece ser daora', curtidas: 12},
        {usuario: gabriel._id, anime: deathNote._id, episodio: 25, texto: 'Deveria ter acabado aqui', spoiler: true, curtidas: 40},
        {usuario: lucas._id, anime: deathNote._id, episodio: 25, texto: 'Melhor episódio até agora', curtidas: 31},
        {usuario: gabriel._id, anime: soloLeveling._id, episodio: 12, texto: 'Essa luta é incrível', curtidas: 55},
        {usuario: lucas._id, anime: soloLeveling._id, episodio: 26, texto: 'Ele ficou forte demais', spoiler: true, curtidas: 22},
        {usuario: gabriel._id, anime: nogamenoLife._id, episodio: 1, texto: 'Cadê a segunda temporada?', curtidas: 60},
        {usuario: carlos._id, anime: fullmetalAlchemist._id, episodio: 1, texto: 'Que saudade desse anime', curtidas: 9},
        {usuario: gabriel._id, anime: fullmetalAlchemist._id, episodio: 1, texto: 'Revendo o melhor anime já feito', curtidas: 100},
    ];

    conectar().then(() => {
        return Promise.all([
            UsuarioModel.deleteMany({}),
            AnimeModel.deleteMany({}),
            AvaliacaoModel.deleteMany({}),
            ProgressoModel.deleteMany({}),
            ComentarioModel.deleteMany({}),
        ]);
    }).then(() => {
        return mongoose.syncIndexes();
    }).then(() => {
        return Promise.all([
            AnimeModel.insertMany([
                deathNote,
                nogamenoLife,
                swordArtOnline,
                soloLeveling,
                fullmetalAlchemist,
                frieren,
                fateStayNight,
            ]),
            UsuarioModel.insertMany([gabriel, lucas, carlos]),
            AvaliacaoModel.insertMany(avaliacoes),
            ProgressoModel.insertMany(progressos),
            ComentarioModel.insertMany(comentarios),
        ]);
    }).then(() => {
        console.log('Dados inseridos!');
    }).catch((erro: Error) => {
        console.log('Deu erro:', erro.message);
    }).finally(() => {
        mongoose.disconnect();
    });