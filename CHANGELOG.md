# Histórico do J&J CineClub

## v1.6.2 — 29/11/2026

- Gesto de exclusão refeito para capturar eventos de toque na camada externa e estável do cartão, inclusive quando iniciados sobre capa, título, marcações e estrelas. Eventos de ponteiro de toque não interferem; perda de captura de um elemento filho não cancela o arraste. Mouse e caneta têm tratamento separado.
- Deslocamento reconhecido a partir de 5 px e lixeira revelada ao soltar após 16 px. Mantém rolagem vertical, toques simples, fechamento por arraste à direita e confirmação de exclusão. Suprime cliques acidentais após deslizar.
- Testes: sintaxe, igualdade da base inicial e nove cenários simulados com os próprios manipuladores (cinco regiões do cartão, toque simples, rolagem vertical, deslize rápido e mouse). Ainda não validado em aparelho físico; testar no celular após publicação. Dados, sincronização e fichas não modificados.

## v1.6.1 — 29/11/2026

- Lixeira acionada por deslize direto, sem espera de 280 ms. Movimento horizontal reconhecido a partir de 6 px e lixeira revelada ao soltar após 18 px (antes 42 px). Arraste pode começar em qualquer parte do cartão; toques simples nos controles e rolagem vertical continuam previstos.
- Animação de abertura/fechamento mais rápida. Exclusão continua exigindo toque na lixeira e confirmação. Sem mudanças no catálogo, backups ou sincronização.
- Testes: sintaxe, igualdade da base inicial e 14 cenários de reconhecimento/limiares do gesto. Toque real no celular ainda precisa ser validado.

## v1.6 — 29/11/2026

- No catálogo, segurar por cerca de 280 ms e deslizar para a esquerda revela a lixeira; deslizar de volta ou tocar fora fecha. Rolagem vertical, toque na ficha e controles de assistidos e avaliação preservados. No computador, clique com o botão direito ou use a tecla Delete com foco na obra.
- Exclusão por gesto e pela edição usa a mesma confirmação explícita; remove a obra, ficha, avaliações, marcações e posição nas filas, com gravação local e sincronização já existente.
- Ficha com grade responsiva de duas colunas em telas maiores e capa acima da sinopse em telas pequenas (até 480 px), dimensões reservadas à imagem e quebra de linhas no texto, evitando sobreposição.
- Mantidos o catálogo inicial, IDs, chave local, formato dos backups e integração com Supabase. Testes realizados: sintaxe JavaScript, igualdade do catálogo inicial e seis cenários de classificação do gesto. Testes físicos de toque, renderização da ficha e propagação da exclusão na nuvem ainda pendentes.

## v1.5 — 29/11/2026 (configuração pública concluída; validação real pendente)

- Sincronização privada por conta compartilhada no Supabase, com controle de acesso por linha (RLS), login e restauração automática da sessão. Nenhuma senha ou chave administrativa no repositório.
- Catálogo, marcações, estrelas, fichas, capas e Próximos 10 sincronizados como um documento versionado. Mantém o armazenamento local e o formato de backup anteriores. Atualizações pendentes são enviadas após reconexão e a aplicação consulta revisões a cada 15 segundos quando visível.
- Primeira conexão exige confirmação de envio quando o banco está vazio; dispositivos sem dados recuperam a nuvem. Mesclagem em três vias preserva alterações independentes, usa controle de revisão para evitar gravar sobre atualizações concorrentes e exige decisão explícita em conflitos.
- Testes realizados: sintaxe do JavaScript; igualdade da base inicial; chave local preservada; mesclagem de alterações independentes, filas de perfis distintos, conflitos e escolhas explícitas, exclusão e recuperação de dispositivo novo. Ainda não testados: banco real, autenticação, IndexedDB, rede, fluxo completo de backup/restauração e sincronização em múltiplos navegadores. URL do projeto e chave publishable configuradas; o teste de rede deste ambiente não conseguiu resolver o domínio. Antes do merge, confirmar a criação da tabela e da conta de autenticação e exportar backup. Validar a integração no primeiro acesso pelo celular original após a publicação controlada.

## v1.4 — 29/11/2026

- Miniaturas de capas à esquerda do catálogo, em tamanho 78 × 116 px (68 × 102 px em celulares), com carregamento sob demanda e indicação de ausência/erro de imagem. Capas já cadastradas aparecem automaticamente; não há pesquisa em massa para títulos sem ficha.
- Editor de capas com pesquisa externa no Google Imagens, colagem de URL HTTPS direta, escolha de resultados com imagens das fontes online existentes, importação da galeria/arquivos, prévia, confirmação e remoção. Não consulta a API do Google nem exige credenciais. Imagens locais são compactadas em JPEG, com limite de 50 mil caracteres por capa, e permanecem no navegador e no backup; a capacidade de armazenamento depende do navegador. Links externos podem expirar ou impedir a exibição.
- Atualização de fichas mostra miniaturas dos resultados e solicita à Wikipédia imagens representativas em maior resolução, incluindo a original quando disponível. Uma nova capa válida substitui a anterior; quando a fonte não fornece imagem acessível, a capa anterior é preservada e o usuário é informado. Opção explícita de manter a capa atual.
- Preservados os 176 títulos iniciais, a chave local e os campos de notas, histórico, filas e backups. Nenhuma alteração automática de dados salvos. Metadados de origem da capa são opcionais.
- Testes executados: sintaxe JavaScript, igualdade do catálogo inicial, lógica de substituição/preservação da capa e validação dos dados JPEG. Testes de navegador real, carregamento das fontes, links do Google e compressão da galeria ainda pendentes.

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
