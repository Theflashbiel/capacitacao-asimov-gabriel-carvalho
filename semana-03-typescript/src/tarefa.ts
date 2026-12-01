export interface TarefaDados {
    nome: string,
    prioridade: Prioridade,
    prazo: Date
    
}

export interface TarefaStatus extends TarefaDados {
    status: Status;
}

export enum Prioridade {
    BAIXA = "Baixa",
    MEDIA = "Média",
    ALTA = "Alta",
    ATRASADA = "Atrasada"
}

export const prioridadePeso: Record<Prioridade, number> = {
    [Prioridade.BAIXA]: 1,
    [Prioridade.MEDIA]: 2,
    [Prioridade.ALTA]: 3,
    [Prioridade.ATRASADA]: 4
}

export enum Status {
    PENDENTE = "Pendente",
    EM_ANDAMENTO = "Em andamento",
    CONCLUIDA = "Concluída",
    ATRASADA = "Atrasada"
}
export type Filtro = "todos" | "pendentes" | "concluidas" | "em andamento" | "atrasada";

export class Tarefa implements TarefaDados {
    public readonly nome: string
    public readonly  prioridade: Prioridade
    private status: Status
    public readonly prazo: Date

    constructor(tarefa: TarefaDados, status: Status = Status.PENDENTE) {
        this.nome = tarefa.nome;
        this.prioridade = tarefa.prioridade;
        this.status = status;
        this.prazo = tarefa.prazo;
    }

    public getStatus(): Status {
        return this.status;
    }
    public atrasado(): boolean {
        const hoje = new Date();
        return this.prazo < hoje && this.status !== Status.CONCLUIDA;
    }
   public estaConcluido(): boolean {
    return this.status === Status.CONCLUIDA;
  }

  public alternarStatus(): void {
    this.status = this.estaConcluido() ? Status.PENDENTE : Status.CONCLUIDA;
  }

    public converte(): TarefaStatus {
        return {
            nome: this.nome,
            prioridade: this.prioridade,
            prazo: this.prazo,
            status: this.status

        }
    }

}
