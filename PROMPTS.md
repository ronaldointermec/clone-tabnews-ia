# Histórico de prompts

Todos os prompts enviados ao Claude Code neste projeto, em ordem cronológica.
Novos prompts são anexados automaticamente pelo hook `.claude/hooks/registrar-prompt.sh`.

### 2026-10-30 17:31

> Crie um site simples usando HTML, com página inicial contendo apenas a seguine lista de nomes, centralizada, com fonte grande e em maiúsculo: RONALDO, BRUNA, MIGUEL, LORENA, E Macarena.

### 2026-10-30 17:36

> sirve essa página da forma mais trivial possível daqui mesmo do ambiente de desenvolvimento para que eu posso visualizar ele do navegador

### 2026-11-03 14:29

> Migre este site para o Next.js versão 16.3.13, da forma mais simples possível, com o mínimo de código necessário, seguindo as convenções modernas do Next.js

### 2026-11-03 14:34

> versão 16.2.12

### 2026-11-03 15:01

> envie essas alterações para a branch principal do repositório remoto no GitHub.

### 2026-11-17 15:56

> Que projeto esse que estamos contruindo?

### 2026-11-17 15:56

> Que projeto esse que estamos contruindo?

### 2026-11-17 16:00

> Crie um aquivo CLAUDE.MD no diretório deste projeto e coloque dentro dele o que você acabou de aprender

### 2026-11-17 16:02

> Que projeto esse que estamos contruindo?

### 2026-11-17 16:06

> Crie um aquivo AGENTS.md no diretório deste projeto e copie para dendeo dele o conteúdo do CLAUDE.md. Depois remova o contúdo de CLAUDE.ms e no lugar dele apenas importe o novo aquivo da seguinte forma: @AGENTS.md

### 2026-11-17 16:06

> Remova do AGENTS.md as informações que tem prazo de vlidade curto, como a que fala sobre o estado atual
> do projet, e também as que não são genéricas o suficiente para serem útens em todas as sessões e para todos
> os agentes.

### 2026-11-17 16:07

> melhor não chumbar a versão no nest e do react, certo?

### 2026-11-17 16:08

> faça o commit na branch principal do github

### 2026-11-26 11:34

> verifique se tem alguma pendencia e envie para o github

### 2026-12-18 16:32

> grave em um aquivo.md todos os prompts que eu já fiz pra você até hoje. e torne isso um ábito

### 2026-12-18 16:35

> tem alguma coisas que estou fazendo no meu vs code local, mas acho que já mandei tudo para o git, favor sincronizar

### 2026-12-18 16:37

> sim, faça o commit e envie para o github, mas antes se consguir recuperar os prompts que usei lá pelo vs code, adicinoe eles no prompts.md tbm

### 2026-12-18 16:39

> faça o merge do PR

### 2026-12-18 16:43

> ok, estou fechando o codepasces daqui

### 2026-12-18 16:43

> ok

### 2026-12-30 19:08

> Instale o Postgres 19.0 para o banco local, rodando no Docker, com as credenciais num .env.development.

### 2026-12-30 19:13

> Crie a rota /api/v1/status, que deve retornar a data e a hora atual, e também a versão, o máximo
> de conexões e as conexões abertas do banco de dados. Toda rota precisa de um teste E2E, que acessa
> o servidor de o banco de verdade. Registre essa regra no AGENTS.md.

### 2026-12-30 19:15

> Adicione o plugin do Viest ao ESLint.

### 2026-12-30 19:16

> Abre um PR com a rota retornando a versão errada do banco de propósito, e com um teste novo sem expect,
> e acompanhe os checks.

### 2026-12-30 19:19

> Reverta as quebras e acompanhe os checks até ficarem verdes

### 2026-12-30 19:25

> abre uma pagina com a nova rota criada

### 2026-12-30 19:53

> Cadastrei na Vercel a DATABASE_URL de um banco Postgres deo Neon para o Preview. Quanto ela existir,
> prefira ela em vez das credenciais separadas, e adicione suporte SSL. Faça o commit e o push e quanto o deploy terminar
> me devolve o link da rota /api/v1/status do preview
