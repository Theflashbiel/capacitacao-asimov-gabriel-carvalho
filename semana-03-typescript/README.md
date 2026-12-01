
# Semana 03 - Typesript


## O que foi feito

- Foram criados 3 arquivos TypeScript: `funcoes.ts`, `index.ts` e `tarefa.ts`.
- No arquivo `tarefa.ts`, estão localizadas as interfaces, os types e a classe utilizados no projeto. Nele, estão definidas as assinaturas das interfaces, dos types e da classe, sem a implementação das funções.
- No arquivo `funcoes.ts`, estão todas as funções que utilizam as interfaces, os types e a classe para realizar determinadas operações, como *adicionar tarefa, remover tarefa e filtrar por status*.
- O arquivo `index.ts` é responsável por conectar os outros arquivos ao `index.html`, além de utilizar as funções e a classe para fazer o site funcionar.

## Dificuldades

- Por conta do tempo, precisei fazer a atividade de última hora. Com isso, algumas funcionalidades que gostaria de implementar acabaram ficando de fora.
- Tive alguns problemas com o compilador, que não estava funcionando corretamente. Precisei resolver esses problemas antes de começar a atividade, o que atrasou meu planejamento e fez com que eu tivesse que realizá-la em cima da hora.

## Estrutura de pastas

```
semana-03-typescript/
├── css/
│   └── styles.css
├── build/
│    ├── funcoes.js
│    ├── index.js
│    └──tarefa.js
├── src/
│    ├── funcoes.ts
│    ├── index.html
│    ├── index.ts
│    └── tarefa.ts
├── README.md
└── tsconfig.json
```

## Link do Site
https://theflashbiel.github.io/capacitacao-asimov-gabriel-carvalho/semana-03-typescript/src/index.html


## Como rodar localmente 

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado
- Extensão **Live Server** no VS Code

### Passo a passo
```bash
git clone https://github.com/Theflashbiel/capacitacao-asimov-gabriel-carvalho.git
cd capacitacao-asimov-gabriel-carvalho
git checkout semana-03-typescript
cd semana-03-typescript
```

Depois, abra `src/index.html` com o **Live Server**.