# Histórico do J&J CineClub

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
