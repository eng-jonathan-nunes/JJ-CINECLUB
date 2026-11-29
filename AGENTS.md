# Diretrizes permanentes do J&J CineClub

Estas diretrizes se aplicam a todo o repositório `eng-jonathan-nunes/JJ-CINECLUB`.

## Publicação, interface e custos

1. Mantenha o endereço público atual, `https://eng-jonathan-nunes.github.io/JJ-CINECLUB/`, e a hospedagem gratuita no GitHub Pages. Preserve o funcionamento sob o caminho `/JJ-CINECLUB/`.
2. Priorize celulares desde o início. Mantenha a compatibilidade com tablets e computadores, incluindo uso por toque e por teclado.
3. Mantenha a interface em português brasileiro, incluindo rótulos, mensagens de erro, confirmações e textos de acessibilidade.
4. Preserve a identidade visual escura e moderna, inspirada em plataformas de streaming, com contraste e legibilidade adequados.
5. Priorize ferramentas e serviços gratuitos. Obtenha autorização do responsável antes de introduzir dependências ou serviços pagos.

## Catálogo e dados locais

6. Preserve todos os dados salvos no navegador, inclusive durante atualizações. Trate a chave atual `jj-cineclub-v1`, o formato dos dados e os IDs dos títulos como contratos de compatibilidade. Preserve títulos adicionados, edições, exclusões, anotações, prioridades, fichas, marcações antigas e histórico. Quando o formato precisar mudar, use uma migração versionada que possa ser executada novamente sem alterar o resultado e mantenha os dados originais recuperáveis em caso de falha.
7. Mantenha os três controles por título: Jé em verde (`je`), Jô em azul (`jo`) e Casal em rosa (`couple`). Marcar Casal marca Jé e Jô; desmarcar Casal mantém os individuais; marcar ambos individualmente não marca Casal; desmarcar um individual também desmarca Casal se estiver marcado. Preserve os campos e o histórico existentes. As filas Próximos 10 são independentes por perfil e utilizam os mesmos IDs e marcações do catálogo. A avaliação pessoal é única por obra, no campo opcional `rating` (1 a 5 estrelas ou ausente/nulo), distinta das notas de fontes externas. Preserve-a nas atualizações, backups e pesquisas de fichas. Capas ficam no campo `details.poster`: preserve imagens existentes quando uma fonte não fornecer uma nova imagem válida ou o usuário optar por manter a capa. Permita editar e remover a capa explicitamente, armazenando imagens da galeria apenas no navegador e nos backups, nunca no repositório. Valide URLs e compacte imagens locais para reduzir o consumo de armazenamento. A descoberta online usa somente o histórico selecionado e deve excluir obras já cadastradas quando identificáveis, sem enviar o catálogo inteiro a terceiros.
8. Mantenha o conteúdo do catálogo inicial separado da estrutura da interface e da lógica do aplicativo. Ao separar a base que hoje está embutida em `index.html`, preserve os IDs existentes e mantenha os dados pessoais no armazenamento do navegador. Planeje como incorporar atualizações do catálogo sem sobrescrever alterações locais nem restaurar títulos excluídos.
9. Preserve a exportação e a importação de backups locais e a compatibilidade com os backups já exportados. Valide o arquivo por inteiro antes de gravar. Peça confirmação para substituir os dados e mantenha o estado anterior se a leitura, a validação ou a gravação falhar.

## Privacidade, testes e versões

10. Mantenha chaves de API, tokens, credenciais e informações privadas fora do código público, dos arquivos estáticos, dos exemplos, dos backups versionados e do histórico Git. Quando uma integração exigir segredo, armazene-o em configuração privada do serviço.
11. Teste as funcionalidades modificadas antes da publicação. Conforme o impacto, verifique o uso em celular, tablet e computador, as três marcações independentes, a persistência após recarregar, a atualização com dados de uma versão anterior e o ciclo completo de exportação e importação. Use dados de teste para operações que substituam dados.
12. Documente cada versão no histórico de alterações, com a data, o que mudou, os testes executados e qualquer impacto nas migrações, nos dados locais ou nos formatos de backup.
