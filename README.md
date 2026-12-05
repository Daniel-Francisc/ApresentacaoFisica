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

A apresentação contém slides sobre o Blender, seus recursos de Física, gravidade, corpos rígidos, fluidos, tecido, campos de força, scripts em Python, diferenciais e exemplos de animações. Para editar o texto do segundo slide, use o elemento `section.slide-content`, preservando o contêiner e as classes estruturais existentes. Consulte [docs/ARQUITETURA.md](docs/ARQUITETURA.md) antes de alterar a estrutura.

Para adicionar um novo slide, não basta duplicar um bloco HTML: também é necessário incluir o botão correspondente na navegação e conferir numeração, acessibilidade, largura inicial da barra de progresso e comportamento em telas menores. A lógica JavaScript descobre os slides existentes pelo seletor `.slide`, mas os botões de navegação e os rótulos numéricos do HTML precisam continuar coerentes.

## Referências já cadastradas

- Blender Foundation. *Introduction — Blender 3.0 Reference Manual*. https://docs.blender.org/manual/en/3.0/getting_started/about/introduction.html
- Blender Foundation. *About Free Software and the GPL — Blender 3.0 Reference Manual*. https://docs.blender.org/manual/en/3.0/getting_started/about/license.html
- Blender Foundation. *Physics — Blender 3.0 Manual*. https://docs.blender.org/manual/en/3.0/physics/index.html
- Blender Foundation. *Gravity — Blender 3.0 Manual*. https://docs.blender.org/manual/en/3.0/physics/forces/gravity.html
- Blender Foundation. *Rigid Body — Blender 3.0 Manual*. https://docs.blender.org/manual/en/3.0/physics/rigid_body/index.html
- Blender Foundation. *Fluid — Blender 3.0 Manual*. https://docs.blender.org/manual/en/3.0/physics/fluid/index.html
- Blender Foundation. *Cloth — Blender 3.0 Manual*. https://docs.blender.org/manual/en/3.0/physics/cloth/index.html
- Blender Foundation. *Force Fields — Blender 3.0 Manual*. https://docs.blender.org/manual/en/3.0/physics/forces/force_fields/index.html
- Blender Foundation. *Python API Overview — Blender 3.0.1 Python API Documentation*. https://docs.blender.org/api/3.0/info_overview.html
- Failes, Ian. “How the ‘I Lost My Body’ filmmakers used Blender to create their startling animated feature”. *befores & afters*, 30 nov. 2019. https://beforesandafters.com/2019/11/30/how-the-i-lost-my-body-filmmakers-used-blender-to-create-their-startling-animated-feature/
- *Flow* (2024). Site oficial. https://flowthemovie.com/
- Foley, Joe. “How Blender helped Gints Zilbalodis make Oscar-nominated Flow”. *Creative Bloq*, 29 jan. 2025. https://www.creativebloq.com/entertainment/movies-tv-shows/how-blender-helped-gints-zilbalodis-make-oscar-nominated-flow
- Failes, Ian. “Giving ‘Spider-Man: Across the Spider-Verse’ that crucial hand-made quality”. *befores & afters*, 10 jan. 2024. https://beforesandafters.com/2024/01/10/giving-spider-man-across-the-spider-verse-that-crucial-hand-made-quality/

## Regras de manutenção

- Manter HTML, CSS e JavaScript separados.
- Não introduzir frameworks ou ferramentas de build sem uma decisão explícita.
- Preservar os nomes das classes e IDs usados pelo JavaScript.
- Manter a navegação por teclado e os atributos de acessibilidade.
- Não alterar a paleta, o espaçamento global ou o desenho dos componentes ao editar apenas o conteúdo.
- Usar caminhos relativos para arquivos locais em `assets/`.
- Verificar links, créditos e direitos de uso de imagens e vídeos.
