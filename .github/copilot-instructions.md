# Instruções do Copilot — Apresentação de Física

Este repositório contém uma apresentação acadêmica feita em HTML, CSS e JavaScript puro. Sua responsabilidade padrão neste projeto é **ajudar a produzir o conteúdo acadêmico**, não redesenhar ou reimplementar o site.

## Prioridade: conteúdo

Quando solicitado, ajude a:
- pesquisar e explicar conceitos físicos relacionados às simulações;
- redigir textos curtos adequados a slides;
- propor títulos, subtítulos, legendas e notas de apresentação;
- organizar a sequência lógica dos tópicos;
- revisar clareza, precisão e consistência;
- formatar referências bibliográficas com dados verificáveis.

Escreva em português brasileiro, com linguagem acadêmica clara e objetiva. Diferencie fatos, aproximações, hipóteses e resultados observados. Não invente valores, parâmetros, resultados de simulação, fontes ou citações. Se faltar informação, indique exatamente o que precisa ser confirmado.

## Preserve a implementação

A menos que o usuário peça explicitamente uma mudança estrutural:
- não altere `css/style.css`;
- não altere `js/main.js`;
- não altere a navegação, os controles ou o comportamento dos slides;
- não renomeie classes, IDs, atributos `data-go` ou seletores usados pelo JavaScript;
- não troque a paleta, tipografia, margens, breakpoints ou identidade visual;
- não adicione frameworks, bibliotecas, dependências npm ou ferramentas de build;
- não substitua o projeto por React, componentes ou outra arquitetura.

Ao inserir conteúdo no `index.html`, preserve os elementos externos `section.slide`, seus IDs, classes e atributos de acessibilidade. Prefira editar o conteúdo interno do slide solicitado. Não remova `hidden` dos slides que devem começar ocultos.

## Como trabalhar com slides

- Um slide deve comunicar uma ideia principal.
- Preserve a ordem dos slides conforme o usuário a determinar; não reorganize os assuntos por conta própria.
- Prefira frases concisas, listas curtas e hierarquia clara.
- Não transforme slides em páginas de texto corrido.
- Quando o conteúdo for extenso, proponha uma divisão em slides em vez de reduzir a fonte ou apertar margens.
- Mantenha unidades, símbolos, notação matemática e nomes técnicos consistentes.
- Relacione explicações teóricas à demonstração prática no Blender quando isso for pertinente.

## Referências

Use fontes confiáveis e identificáveis. Não fabrique autor, título, ano, edição ou URL. Inclua os dados necessários para que a referência possa ser conferida. A documentação oficial usada como ponto de partida é o Blender 3.0 Reference Manual: https://docs.blender.org/manual/en/3.0/.

## Antes de concluir

Informe quais arquivos foram alterados e por quê. Se a solicitação era apenas produzir conteúdo, não faça mudanças de CSS ou JavaScript. Se perceber que a estrutura atual não comporta o conteúdo, explique a necessidade e proponha a alteração em vez de modificar a arquitetura por conta própria.

A documentação técnica do projeto está em `docs/ARQUITETURA.md`; consulte-a antes de editar a estrutura HTML.
