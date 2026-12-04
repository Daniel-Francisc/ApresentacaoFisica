# Apresentação de Física

Apresentação acadêmica em formato de slides web, feita com HTML, CSS e JavaScript puro. A identidade visual usa uma paleta inspirada no GitHub Dark e o projeto está preparado para apresentar o trabalho de Física com simulações no Blender 3.0.

## Objetivo e divisão do trabalho

O projeto separa **produção do conteúdo** de **implementação da apresentação**:

- **Copilot — conteúdo:** pesquisa e redação acadêmica, explicações dos conceitos físicos, títulos, sínteses, legendas e organização textual. Deve preservar a estrutura e as classes existentes.
- **ChatGPT — estrutura e interface:** arquitetura dos slides, HTML estrutural, CSS, responsividade, navegação, interações e organização dos componentes.

O conteúdo acadêmico deve ser revisado antes de entrar na apresentação. Não invente resultados de simulações, valores físicos, fontes ou conclusões que não tenham sido fornecidos ou verificados.

## Como executar

Abra `index.html` diretamente em um navegador moderno. Não há etapa de build, dependências npm ou servidor obrigatório.

O site usa recursos externos para as fontes Inter/DM Mono e para o símbolo do Blender. Sem conexão com a internet, o navegador usa fontes alternativas e o símbolo remoto pode não carregar.

## Navegação

- `←` e `→`: slide anterior e próximo.
- `PageUp` e `PageDown`: navegar.
- `Home` e `End`: primeiro e último slide.
- Barra de espaço: avançar um slide.
- Menu superior e setas inferiores: navegação por clique.
- O endereço recebe um fragmento como `#slide-2`, permitindo abrir diretamente um slide.

## Estrutura de diretórios

```text
.
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js
├── assets/
│   ├── images/
│   └── videos/
├── docs/
│   └── ARQUITETURA.md
└── .github/
    └── copilot-instructions.md
```

## Responsabilidade dos arquivos

| Arquivo | Responsabilidade |
|---|---|
| `index.html` | Estrutura semântica, cabeçalho, navegação, slides e rodapé de controles. |
| `css/style.css` | Paleta, tipografia, dimensões, espaçamentos, componentes, estados e layout responsivo. |
| `js/main.js` | Estado do slide ativo, navegação, atalhos, progresso, botões e hash da URL. |
| `assets/images/` | Imagens usadas nos slides. |
| `assets/videos/` | Vídeos das simulações e demonstrações. |
| `docs/ARQUITETURA.md` | Documentação técnica e convenções para manutenção. |
| `.github/copilot-instructions.md` | Regras para o Copilot trabalhar prioritariamente no conteúdo. |

## Como inserir conteúdo

A página de conteúdo atual é um espaço reservado. O conteúdo deve ser inserido dentro do elemento `section.slide-content` do segundo slide, preservando o contêiner do slide e as classes estruturais existentes. Consulte [docs/ARQUITETURA.md](docs/ARQUITETURA.md) antes de alterar a estrutura.

Para adicionar um novo slide, não basta duplicar um bloco HTML: também é necessário incluir o botão correspondente na navegação e conferir numeração, acessibilidade e comportamento em telas menores. A lógica JavaScript descobre os slides existentes pelo seletor `.slide`, mas os botões de navegação e os rótulos numéricos do HTML precisam continuar coerentes.

## Referências já cadastradas

Blender Foundation. *Blender 3.0 Reference Manual*. https://docs.blender.org/manual/en/3.0/

## Regras de manutenção

- Manter HTML, CSS e JavaScript separados.
- Não introduzir frameworks ou ferramentas de build sem uma decisão explícita.
- Preservar os nomes das classes e IDs usados pelo JavaScript.
- Manter a navegação por teclado e os atributos de acessibilidade.
- Não alterar a paleta, o espaçamento global ou o desenho dos componentes ao editar apenas o conteúdo.
- Usar caminhos relativos para arquivos locais em `assets/`.
- Verificar links, créditos e direitos de uso de imagens e vídeos.
