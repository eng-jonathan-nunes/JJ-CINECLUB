# Ativação da sincronização J&J CineClub

**A integração não está ativa enquanto o projeto Supabase não for configurado e testado.**

1. Criar um projeto Supabase dedicado, no plano adequado. Executar setup.sql no SQL Editor.
2. Criar uma conta de autenticação e-mail/senha exclusiva do CineClub em Authentication > Users. Confirmar o e-mail administrativamente se necessário. Não reutilizar senhas pessoais. Desabilitar cadastro público se não for necessário.
3. Configurar sync-config.js com a URL pública do projeto e a chave publishable (ou anon legada). Nunca gravar service_role, chave secreta, senha ou tokens no GitHub.
4. Validar que a API anônima não consegue ler/gravar e que uma conta autenticada não consegue acessar a linha de outra conta. Testar login, refresh de sessão, CAS por revisão e restauração do backup em projeto de teste.
5. No celular original, exportar o backup JSON para um local seguro. Não limpar dados do navegador.
6. Publicar a versão configurada pelo GitHub Pages. No celular original, entrar com a conta CineClub e confirmar o primeiro envio do catálogo. Conferir o estado sincronizado.
7. No PC e nos demais dispositivos, abrir o mesmo link e entrar na mesma conta CineClub. Confirmar recuperação dos dados e testar ida/volta de marcações, estrelas, capas, títulos e filas. Se houver dados locais próprios, exportar backup antes da combinação.
8. Testar perda de rede, retomada, concorrência e conflitos. Em dispositivo compartilhado/público, a desconexão mantém a cópia local; proteja o acesso ao navegador.

A nuvem não fica pública. A aplicação mantém uma cópia offline local. A sincronização exige internet e uma sessão válida; limites e pausas do plano gratuito dependem do provedor.
