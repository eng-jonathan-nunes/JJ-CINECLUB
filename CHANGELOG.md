# Histórico do J&J CineClub

## v1.3 — 29/11/2026

- Avaliação única do casal de 1 a 5 estrelas por obra, editável na lista e na ficha; opção para remover a avaliação e filtros de avaliados, não avaliados e favoritos.
- Descoberta online por perfil (todo o histórico, casal, Jé ou Jô), com peso maior para 4 e 5 estrelas e menor para 1 e 2. Busca Wikidata por gêneros para filmes e séries e AniList por gêneros e recomendações da comunidade para animes; exclusão de obras conhecidas por identificador, fonte ou nome/aliases; classificação por afinidade e roleta ponderada. Permite importar a ficha da obra descoberta.
- Não envia o histórico inteiro às fontes: apenas gêneros e até dois títulos de anime para consultas específicas. Não é IA generativa, nem garante equivalência de enredo ou ausência de duplicatas com nomes alternativos desconhecidos.
- Corrige duplicação de candidatos de Natal e repetição de cadastro nas sugestões locais.
- Campo opcional `rating` no registro existente, incluído no backup; chave `jj-cineclub-v1`, IDs, catálogo inicial, filas e formato de backup preservados. Backups antigos continuam válidos; notas antigas ausentes equivalem a sem avaliação.
- Testes de lógica: sintaxe JavaScript, igualdade dos 176 títulos e seus IDs, validação da nota, seleção de histórico e peso de favoritos, exclusão de títulos cadastrados e ordenação por afinidade. Testes em navegador real e consultas externas ainda pendentes.

## v1.2 — 29/11/2026

- Busca local por título, sem acentos, nos três Próximos 10; até oito resultados por vez.
- Filtro por gêneros múltiplos com combinação OU/E; seleção múltipla e gêneros personalizados na edição/cadastro.
- Busca por título em fontes abertas para importar novas obras com ficha e gêneros disponíveis; revisão de nome, categoria e gêneros antes de salvar; detecção de duplicidades por fonte ou nome/categoria/ano.
- Importação iniciada pela fila pode adicionar a obra também à fila escolhida.
- Mantidos a chave local, o formato de backup em array e os 176 títulos iniciais com seus IDs; nenhuma migração destrutiva.
- Testes realizados: sintaxe JavaScript, igualdade do catálogo inicial, unicidade dos IDs, filtros OU/E e normalização de gêneros, limite de dez itens, ausência de duplicação, ordem, independência de filas, preservação de marcação e reversão quando a gravação falha (testes de lógica com ambiente simulado). Ainda pendem testes reais de interface, rede e restauração de backup antes/depois da publicação.
- Fontes externas podem retornar fichas incompletas ou em outro idioma; busca por título não equivale à IA de recomendações em tempo real.

## v1.1 — 29/11/2026

Catálogo em caixas de categorias, marcação automática do casal, três filas, pesquisa por fontes públicas e proteção de gravação/importação. Mantido o armazenamento local.
