/**
 * Este módulo é responsável por armazenar e recuperar personagens
 * utilizando o armazenamento local do navegador.
 */

const CHAVE_PERSONAGENS = "mightyBladeBuilder.personagens";

/**
 * Recupera a lista de personagens armazenada.
 */
export function listarPersonagens() {
    try {
        const dados = localStorage.getItem(CHAVE_PERSONAGENS);

        if (dados === null) {
            return [];
        }

        const personagens = JSON.parse(dados);

        if (!Array.isArray(personagens)) {
            throw new Error("O conteúdo armazenado não é uma lista de personagens :(.");
        }

        return personagens;
    } catch (erro) {
        throw new Error("Não foi possível recuperar os personagens armazenados :(.", {
            cause: erro
        });
    }
}

/**
 * Busca um personagem pelo identificador.
 */
export function buscarPersonagem(id) {
    if (typeof id !== "string" || id.trim() === "") {
        throw new Error("Informe um identificador válido.");
    }

    const personagens = listarPersonagens();

    return personagens.find(personagem => personagem.id === id) ?? null;
}

/**
 * Salva um personagem ou substitui seus dados, caso já exista.
 */
export function salvarPersonagem(personagem) {
    if (!personagem || typeof personagem !== "object" || Array.isArray(personagem) || typeof personagem.id !== "string" || personagem.id.trim() === "") {
        throw new Error("Informe um personagem com identificador válido.");
    }

    const personagens = listarPersonagens();
    const indice = personagens.findIndex(item => item.id === personagem.id);

    if (indice === -1) {
        personagens.push(personagem);
    } else {
        personagens[indice] = personagem;
    }

    try {
        localStorage.setItem(CHAVE_PERSONAGENS, JSON.stringify(personagens));
        return personagem;
    } catch (erro) {
        throw new Error("Não foi possível salvar o personagem:(.", {
            cause: erro
        });
    }
}

/**
 * Atualiza um personagem que já esteja armazenado.
 */
export function atualizarPersonagem(personagem) {
    if (!personagem || typeof personagem !== "object" || Array.isArray(personagem) || typeof personagem.id !== "string" || personagem.id.trim() === "") {
        throw new Error("Informe um personagem com identificador válido.");
    }

    const personagens = listarPersonagens();
    const indice = personagens.findIndex(item => item.id === personagem.id);

    if (indice === -1) {
        throw new Error("O personagem informado não foi encontrado.");
    }

    personagens[indice] = {...personagem, atualizadoEm: new Date().toISOString()};

    try {
        localStorage.setItem(CHAVE_PERSONAGENS, JSON.stringify(personagens));
        return personagens[indice];
    } catch (erro) {
        throw new Error("Não foi possível atualizar o personagem :(.", {
            cause: erro
        });
    }
}

/**
 * Exclui um personagem pelo identificador.
 */
export function excluirPersonagem(id) {
    if (typeof id !== "string" || id.trim() === "") {
        throw new Error("Informe um identificador válido.");
    }

    const personagens = listarPersonagens();
    const listaAtualizada = personagens.filter(
        personagem => personagem.id !== id
    );

    if (listaAtualizada.length === personagens.length) {
        return false;
    }

    try {
        localStorage.setItem(
            CHAVE_PERSONAGENS,
            JSON.stringify(listaAtualizada)
        );

        return true;
    } catch (erro) {
        throw new Error("Não foi possível excluir o personagem :(.", {
            cause: erro
        });
    }
}
