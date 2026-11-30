import {Filtro,Prioridade,Status,Tarefa} from './tarefa.js'
import {tituloValido,salvaTarefa,filtraTarefas,carregaTarefas,formataData,lerData,ordenaTarefas,removeTarefa} from './funcoes.js'

const form = document.querySelector("#app form") as HTMLFormElement;
const nome = document.querySelector("#nome") as HTMLInputElement;
const prioridade = document.querySelector("#status") as HTMLSelectElement;
const status = document.querySelector("#status") as HTMLSelectElement;
const prazo = document.querySelector("#prazo") as HTMLInputElement;
const filtro = document.querySelector("#filtro") as HTMLSelectElement;
const lista = document.querySelector("#app ul") as HTMLUListElement;

let tarefas: Tarefa[] = carregaTarefas("tarefas");

function criarBotao(texto: string, acao:() => void): HTMLButtonElement {
    const botao = document.createElement("button");
    botao.textContent = texto;
    botao.addEventListener("click", acao);
    return botao;
}
function atualiza(): void {
    tarefas = ordenaTarefas(tarefas);
    salvaTarefa("tarefas", tarefas);
    listaTarefa();
}

form.onsubmit = evento => {
    evento.preventDefault();
    adicionarTarefa();
};

function adicionarTarefa(): void {
    const nomea:string = nome.value.trim();
    if (!tituloValido(nomea)) {
        alert("O título da tarefa não pode ser vazio.");
        return;
    }
    tarefas.push(new Tarefa({
        nome: nomea,
        prioridade: prioridade.value as Prioridade,
        prazo: lerData(prazo.value)
    },
        status.value as Status
))
    form.reset()
    atualiza()


}
function listaTarefa(): void {


}

filtro.onchange = listaTarefa;
atualiza();