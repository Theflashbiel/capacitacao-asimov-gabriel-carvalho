export var Prioridade;
(function (Prioridade) {
    Prioridade["BAIXA"] = "Baixa";
    Prioridade["MEDIA"] = "M\u00E9dia";
    Prioridade["ALTA"] = "Alta";
    Prioridade["ATRASADA"] = "Atrasada";
})(Prioridade || (Prioridade = {}));
export const prioridadePeso = {
    [Prioridade.BAIXA]: 1,
    [Prioridade.MEDIA]: 2,
    [Prioridade.ALTA]: 3,
    [Prioridade.ATRASADA]: 4
};
export var Status;
(function (Status) {
    Status["PENDENTE"] = "Pendente";
    Status["EM_ANDAMENTO"] = "Em andamento";
    Status["CONCLUIDA"] = "Conclu\u00EDda";
    Status["ATRASADA"] = "Atrasada";
})(Status || (Status = {}));
export class Tarefa {
    nome;
    prioridade;
    status;
    prazo;
    constructor(tarefa, status = Status.PENDENTE) {
        this.nome = tarefa.nome;
        this.prioridade = tarefa.prioridade;
        this.status = status;
        this.prazo = tarefa.prazo;
    }
    getStatus() {
        return this.status;
    }
    atrasado() {
        const hoje = new Date();
        return this.prazo < hoje && this.status !== Status.CONCLUIDA;
    }
    estaConcluido() {
        return this.status === Status.CONCLUIDA;
    }
    alternarStatus() {
        this.status = this.estaConcluido() ? Status.PENDENTE : Status.CONCLUIDA;
    }
    converte() {
        return {
            nome: this.nome,
            prioridade: this.prioridade,
            prazo: this.prazo,
            status: this.status
        };
    }
}
