import { Injectable, computed, signal } from '@angular/core';
import { NovaTarefa, Prioridade, Status, Tarefa } from '../models/tarefa_modelo';

@Injectable({ providedIn: 'root' })
export class TarefaService {
  private proximoId = 4;

  private readonly lista = signal<Tarefa[]>([]);


  public readonly tarefas = this.lista.asReadonly();

  public readonly total = computed(() => this.lista().length);
  public readonly totalConcluidas = computed(
    () => this.lista().filter(t => t.status === Status.CONCLUIDA).length
  );

 
  public buscarPorId(id: number): Tarefa | undefined {
    return this.lista().find(t => t.id === id);
  }


  public adicionar(dados: NovaTarefa): void {
    const nova: Tarefa = { ...dados, id: this.proximoId++ };
    this.lista.update(tarefas => [...tarefas, nova]);
  }


  public atualizar(id: number, dados: NovaTarefa): void {
    this.lista.update(tarefas => tarefas.map(t => (t.id === id ? { ...dados, id } : t)));
  }

  public alternarConclusao(id: number): void {
    this.lista.update(tarefas =>
      tarefas.map(t =>
        t.id === id
          ? { ...t, status: t.status === Status.CONCLUIDA ? Status.PENDENTE : Status.CONCLUIDA }
          : t
      )
    );
  }


  public remover(id: number): void {
    this.lista.update(tarefas => tarefas.filter(t => t.id !== id));
  }
}