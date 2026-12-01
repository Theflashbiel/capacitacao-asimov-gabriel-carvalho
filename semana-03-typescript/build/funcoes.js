import { Status, Tarefa, prioridadePeso } from "./tarefa.js";
export const FiltroMap = {
    "pendentes": Status.PENDENTE,
    "concluidas": Status.CONCLUIDA,
    "em andamento": Status.EM_ANDAMENTO
};
export function tituloValido(titulo) {
    return titulo.trim().length > 0;
}
export function formataData(data) {
    const dia = data.getDate().toString().padStart(2, "0");
    const mes = (data.getMonth() + 1).toString().padStart(2, "0");
    const ano = data.getFullYear();
    return `${dia}/${mes}/${ano}`;
}
export function lerData(data) {
    return new Date(`${data}T00:00:00`);
}
export function ordenaTarefas(tarefas) {
    return tarefas.sort((a, b) => {
        const prioridadeA = prioridadePeso[a.prioridade];
        const prioridadeB = prioridadePeso[b.prioridade];
        return prioridadeB - prioridadeA;
    });
}
export function filtraTarefas(tarefas, filtro) {
    if (filtro === "todos") {
        return tarefas;
    }
    if (filtro === "atrasada") {
        return tarefas.filter(tarefa => tarefa.atrasado());
    }
    return tarefas.filter(tarefa => tarefa.getStatus() === FiltroMap[filtro]);
}
export function salvaTarefa(aux, tarefas) {
    localStorage.setItem(aux, JSON.stringify(tarefas.map(tarefa => tarefa.converte())));
}
export function carregaTarefas(aux) {
    const tarefasAux = JSON.parse(localStorage.getItem(aux) ?? "[]");
    return tarefasAux.map(item => new Tarefa({ ...item, prazo: new Date(item.prazo) }, item.status));
}
export function removeTarefa(aux, tarefa) {
    return aux.filter(aux2 => aux2 !== tarefa);
}
