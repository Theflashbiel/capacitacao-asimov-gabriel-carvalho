import { Tarefa } from './tarefa.js';
import { tituloValido, salvaTarefa, filtraTarefas, carregaTarefas, formataData, lerData, ordenaTarefas, removeTarefa } from './funcoes.js';
const form = document.querySelector("#app form");
const nome = document.querySelector("#nome");
const prioridade = document.querySelector("#prioridade");
const status = document.querySelector("#status");
const prazo = document.querySelector("#prazo");
const filtro = document.querySelector("#filtro");
const lista = document.querySelector("#app ul");
let tarefas = carregaTarefas("tarefas");
function criarBotao(texto, acao) {
    const botao = document.createElement("button");
    botao.textContent = texto;
    botao.addEventListener("click", acao);
    return botao;
}
function atualiza() {
    tarefas = ordenaTarefas(tarefas);
    salvaTarefa("tarefas", tarefas);
    listaTarefa();
}
form.onsubmit = evento => {
    evento.preventDefault();
    adicionarTarefa();
};
function adicionarTarefa() {
    const nomea = nome.value.trim();
    if (!tituloValido(nomea)) {
        alert("O título da tarefa não pode ser vazio.");
        return;
    }
    tarefas.push(new Tarefa({
        nome: nomea,
        prioridade: prioridade.value,
        prazo: lerData(prazo.value)
    }, status.value));
    form.reset();
    atualiza();
}
function criaItem(tarefa) {
    const item = document.createElement("li");
    const texto = document.createElement("div");
    texto.className = "texto";
    const titulo = document.createElement("strong");
    titulo.textContent = tarefa.nome;
    const detalhes = document.createElement("small");
    detalhes.textContent = `Prioridade ${tarefa.prioridade} • ${tarefa.getStatus()} • Prazo ${formataData(tarefa.prazo)}`;
    if (tarefa.atrasado()) {
        item.classList.add("atrasado");
        item.textContent += " ATRASADO";
    }
    if (tarefa.estaConcluido()) {
        item.classList.add("Concluido");
    }
    texto.append(titulo, detalhes);
    item.appendChild(texto);
    if (!tarefa.estaConcluido()) {
        item.appendChild(criarBotao("Concluir", () => {
            tarefa.alternarStatus();
            atualiza();
        }));
    }
    item.appendChild(criarBotao("Remover", () => {
        tarefas = removeTarefa(tarefas, tarefa);
        atualiza();
    }));
    return item;
}
function listaTarefa() {
    lista.innerHTML = "";
    for (const tarefa of filtraTarefas(tarefas, filtro.value)) {
        lista.appendChild(criaItem(tarefa));
    }
}
filtro.onchange = listaTarefa;
atualiza();
