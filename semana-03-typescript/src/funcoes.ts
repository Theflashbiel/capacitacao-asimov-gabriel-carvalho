import {Prioridade, Status, Tarefa, prioridadePeso, Filtro} from "./tarefa.js";

 export type TarefaAux = {
    nome: string,
    prioridade: Prioridade,
    prazo: string,
    status: Status
}

export const FiltroMap: Record<Exclude<Filtro, "todos" | "atrasada">, Status> = {
    "pendentes": Status.PENDENTE,
    "concluidas": Status.CONCLUIDA,
    "em andamento": Status.EM_ANDAMENTO
}

export function tituloValido(titulo: string): boolean {
    return titulo.trim().length > 0;
}

export function formataData(data: Date): string {
    const dia = data.getDate().toString().padStart(2, "0");
    const mes = (data.getMonth() + 1).toString().padStart(2, "0");
    const ano = data.getFullYear();
    return `${dia}/${mes}/${ano}`;
}
export function lerData (data: string): Date {
    return new Date(`${data}T00:00:00`);
}

export function ordenaTarefas(tarefas: Tarefa[]): Tarefa[] {
    return tarefas.sort((a, b) => {
        const prioridadeA = prioridadePeso[a.prioridade];
        const prioridadeB = prioridadePeso[b.prioridade]; 
        return prioridadeB - prioridadeA 
    })
}

export function filtraTarefas(tarefas: Tarefa[], filtro: Filtro): Tarefa[] {
    if (filtro === "todos") {
        return tarefas;
    }
      if (filtro === "atrasada") {
        return tarefas.filter(tarefa => tarefa.atrasado());
    }
    return tarefas.filter(tarefa => tarefa.getStatus() === FiltroMap[filtro]);  
}

 export function salvaTarefa(aux: string, tarefas: Tarefa[]): void {
    localStorage.setItem(aux, JSON.stringify(tarefas.map(tarefa => tarefa.converte())));
}

export function carregaTarefas(aux: string): Tarefa[]{
    const tarefasAux: TarefaAux[] = JSON.parse(localStorage.getItem(aux) ?? "[]");

    return tarefasAux.map(item =>
        new Tarefa({ ...item, prazo: new Date(item.prazo) }, item.status)
    );
}

export function removeTarefa<T>(aux: T[], tarefa: T): T[] {
    return aux.filter(aux2 => aux2 !== tarefa)
}