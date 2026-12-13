import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TarefaService } from '../../services/tarefa_services';
import { NovaTarefa, Prioridade, Status } from '../../models/tarefa_modelo';

@Component({
  imports: [FormsModule, RouterLink],
  selector: 'app-tarefa-form',
  styleUrl: './tarefa-form.css',
  templateUrl: './tarefa-form.html',
})
export class TarefaForm {
  private readonly tarefaService = inject(TarefaService);
  private readonly router = inject(Router);

  protected readonly prioridades = Object.values(Prioridade);
  protected readonly listaStatus = Object.values(Status);


  protected dados: NovaTarefa = {
    titulo: '',
    descricao: '',
    prioridade: Prioridade.MEDIA,
    status: Status.PENDENTE,
    prazo: '',
  };

  protected get tituloValido(): boolean {
    return this.dados.titulo.trim().length > 0;
  }

  protected salvar(): void {
    if (!this.tituloValido) return;

    this.tarefaService.adicionar({ ...this.dados, titulo: this.dados.titulo.trim() });
    this.router.navigate(['/']); // volta para a lista
  }
}