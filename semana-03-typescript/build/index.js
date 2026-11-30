import { Tarefa } from './tarefa.js';
import { tituloValido, salvaTarefa, carregaTarefas, lerData, ordenaTarefas } from './funcoes.js';
const form = document.querySelector("#app form");
const nome = document.querySelector("#nome");
const prioridade = document.querySelector("#status");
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
function listaTarefa() {
}
filtro.onchange = listaTarefa;
atualiza();
