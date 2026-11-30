import {Prioridade, Status, Tarefa, prioridadePeso, Filtro} from "./tarefa.js";

type TarefaAux = {
    nome: string,
    prioridade: Prioridade,
    prazo: string,
    status: Status
}

const FiltroMap: Record<Exclude<Filtro, "todos">, Status> = {
    "pendentes": Status.PENDENTE,
    "concluidas": Status.CONCLUIDA,
    "em andamento": Status.EM_ANDAMENTO
}

function tituloValido(titulo: string): boolean {
    return titulo.trim().length > 0;
}

function formataData(data: Date): string {
    const dia = data.getDate().toString().padStart(2, "0");
    const mes = (data.getMonth() + 1).toString().padStart(2, "0");
    const ano = data.getFullYear();
    return `${dia}/${mes}/${ano}`;
}
function lerData (data: string): Date {
    return new Date(`${data}T00:00:00`);
}

function ordenaTarefas(tarefas: Tarefa[]): Tarefa[] {
    return tarefas.sort((a, b) => {
        const prioridadeA = prioridadePeso[a.prioridade];
        const prioridadeB = prioridadePeso[b.prioridade]; 
        return prioridadeB - prioridadeA 
    })
}

function filtraTarefas(tarefas: Tarefa[], filtro: Filtro): Tarefa[] {
    if (filtro === "todos") {
        return tarefas;
    }
    return tarefas.filter(tarefa => tarefa.getStatus() === FiltroMap[filtro]);  
}

 function salvaTarefa(aux: string, tarefas: Tarefa[]): void {
    localStorage.setItem(aux, JSON.stringify(tarefas.map(tarefa => tarefa.converte())));
}

function carregaTarefas(aux: string): Tarefa[]{
    const tarefasAux: TarefaAux[] = JSON.parse(localStorage.getItem(aux) ?? "[]");

    return tarefasAux.map(item =>
        new Tarefa({ ...item, prazo: new Date(item.prazo) }, item.status)
    );
}

function removeTarefa<T>(aux: T[], tarefa: T): T[] {
    return aux.filter(aux2 => aux2 !== tarefa)
}