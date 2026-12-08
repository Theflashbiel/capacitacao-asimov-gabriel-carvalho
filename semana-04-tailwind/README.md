# Semana 04 - Taliwind


## O que foi feito

- Adaptei o que tinha feito na entrega da semana 2 para tailwind e fiz algumas alterações visuais
    - Mudei as cores de fundo do site para algo mais agradavel
    - Aumentei o tamanho dos textos das paginas e diminui o tamanho do texto do menu
    - A fonte foi trocada pela fonte Poppins
- Organização das pastas foi mudada para um jeito mais organizado
- Foi criada uma pagina html da documentação do Desig System
- Foi adicionado o modo escuro, mas só se adapta ao tema do navegador, não tem botão em si para trocar o modo

## Dificuldades 
- As maiores dificuldades foram mesmo de colocar o que tinha em mente no papel
- Algumas vezes o compilador do tailwind bugava e eu tinha que  reiniciar o vscode

## Estruturas das Pastas
```
semana-04-tailwind/
├── README.md
└── curriculo/
    ├── build/
    │   └── scripts/
    │       └── menu.js
    ├── node_modules/
    ├── src/
    │   ├── assets/
    │   │   ├── Cópia de ZV206136.jpg
    │   │   ├── foto_Asimov.jpg
    │   │   ├── github-logo.png
    │   │   ├── IMG_9393.JPG
    │   │   ├── instagram_icon.png
    │   │   ├── link-puto.png
    │   │   ├── linkedin.png
    │   │   └── logo.png
    │   ├── pages/
    │   │   ├── asimov.html
    │   │   ├── contato.html
    │   │   ├── curriculo.html
    │   │   ├── design_System.html
    │   │   ├── index.html
    │   │   └── portifolio.html
    │   ├── scripts/
    │   │   └── menu.ts
    │   └── styles/
    │       ├── output.css
    │       └── styles.css
    ├── package-lock.json
    ├── package.json
    └── tsconfig.json
```
## Link do Site
[Portifólio](https://theflashbiel.github.io/capacitacao-asimov-gabriel-carvalho/semana-04-tailwind/curriculo/src/pages/index.html)


## Como rodar localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado
- Extensão **Live Server** no VS Code

### Passo a passo
```bash
git clone https://github.com/Theflashbiel/capacitacao-asimov-gabriel-carvalho.git
cd capacitacao-asimov-gabriel-carvalho
git checkout semana-04-tailwind
cd semana-04-tailwind/curriculo
npm install
```

Para gerar o CSS do Tailwind e atualizar a cada alteração:
```bash
npm run dev
```

Depois, abra `src/pages/index.html` com o **Live Server**.