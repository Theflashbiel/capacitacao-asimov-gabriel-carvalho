# Semana 05 - Angular

## O que foi feito

- Foi adaptado o codigo da semana 3 das tarefas e foi também adaptado o Design System da entrega da semana 4
- Criei um pipe para mostrar a data no formato que eu queria sendo dia/mês/ano
- O modo escuro se comporta de acordo com o tema do navegador
- Foram criados 5 componentes: Header, Card, Filtro, Lista e TarefaForm 
- Foram criadas rotas para as paginas:
    - / : Lista de tarefas, o menu principal
    - /nova: Para criar nova tarefa 
    - /editar/id: Para editar uma tarefa

## Difilcudades
- Tive difilcudade para entender de como os inputs e outputs se comunicavam entre si
- Tive bastante erros, então toda hora tava precisando corrigir algum erro
- Por questão de tempo não me consegui me consentrar totalmente na atividade


## Estrutura das Pastas
```
semana-05-angular/
├── README.md
└── gerenciador/
    ├── public/
    │   └── favicon.ico
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   │   ├── card/
    │   │   │   │   ├── card.css
    │   │   │   │   ├── card.html
    │   │   │   │   ├── card.spec.ts
    │   │   │   │   └── card.ts
    │   │   │   ├── filtro/
    │   │   │   │   ├── filtro.css
    │   │   │   │   ├── filtro.html
    │   │   │   │   ├── filtro.spec.ts
    │   │   │   │   └── filtro.ts
    │   │   │   └── header/
    │   │   │       ├── header.css
    │   │   │       ├── header.html
    │   │   │       ├── header.spec.ts
    │   │   │       └── header.ts
    │   │   ├── models/
    │   │   │   └── tarefa_modelo.ts
    │   │   ├── pages/
    │   │   │   ├── lista/
    │   │   │   │   ├── lista.css
    │   │   │   │   ├── lista.html
    │   │   │   │   ├── lista.spec.ts
    │   │   │   │   └── lista.ts
    │   │   │   └── tarefa-form/
    │   │   │       ├── tarefa-form.css
    │   │   │       ├── tarefa-form.html
    │   │   │       ├── tarefa-form.spec.ts
    │   │   │       └── tarefa-form.ts
    │   │   ├── pipes/
    │   │   │   └── data_pipe.ts
    │   │   ├── services/
    │   │   │   └── tarefa_services.ts
    │   │   ├── app.config.ts
    │   │   ├── app.css
    │   │   ├── app.html
    │   │   ├── app.routes.ts
    │   │   ├── app.spec.ts
    │   │   └── app.ts
    │   ├── index.html
    │   ├── main.ts
    │   └── styles.css
    ├── .postcssrc.json
    ├── angular.json
    ├── package-lock.json
    ├── package.json
    ├── README.md
    ├── tsconfig.app.json
    ├── tsconfig.json
    └── tsconfig.spec.json
```

## Link do Site
## Link do Site
[Gerenciador de Tarefas](https://theflashbiel.github.io/capacitacao-asimov-gabriel-carvalho/semana-05-angular/gerenciador/)

## Como rodar localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado

### Passo a passo
```bash
git clone https://github.com/Theflashbiel/capacitacao-asimov-gabriel-carvalho.git
cd capacitacao-asimov-gabriel-carvalho
git checkout semana-05-angular
cd semana-05-angular/gerenciador
npm install
npm start
```

Depois, abra `http://localhost:4200` no navegador.
Se tiver o Angular CLI instalado, também dá para usar `ng serve` no lugar de `npm start`.