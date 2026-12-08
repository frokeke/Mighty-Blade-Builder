/**
 * Arquivo principal da aplicação Mighty Blade Builder.
 */

import { criarPersonagem } from "./core/character.js";

import { salvarPersonagem, listarPersonagens, buscarPersonagem, atualizarPersonagem, excluirPersonagem } from "./core/storage.js";

const CONFIGURACAO_APLICACAO = {
    nome: "Mighty Blade Builder",
    versao: "0.1.0",
    sistema: "mighty-blade-3.5"
};

/**
 * Cria um personagem e o armazena.
 */
function criarNovoPersonagem() {
    const personagem = criarPersonagem();

    return salvarPersonagem(personagem);
}

/**
 * Recupera todos os personagens armazenados.
 */
function carregarPersonagens() {
    return listarPersonagens();
}

/**
 * Inicializa a aplicação.
 */
function inicializarAplicacao() {
    console.log(`${CONFIGURACAO_APLICACAO.nome} iniciado.`);
    console.log(`Versão: ${CONFIGURACAO_APLICACAO.versao}`);
    console.log(`Sistema: ${CONFIGURACAO_APLICACAO.sistema}`);

    const personagens = carregarPersonagens();

    console.log(`Personagens armazenados: ${personagens.length}`);

    document.body.dataset.appInitialized = "true";
}

document.addEventListener("DOMContentLoaded", inicializarAplicacao);
