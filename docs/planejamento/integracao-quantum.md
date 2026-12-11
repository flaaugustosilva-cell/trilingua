# Planejamento: integração futura com o QUANTUM

Situação: **planejamento apenas** (11/12/2026). Nada aqui está implementado. Este documento não cria conexão de rede,
botão, chave de API nem dependência. O QUANTUM é um assistente pessoal desenvolvido em outro repositório; este
repositório é público e não contém código, credenciais ou dados dele.

## Objetivo

Permitir, no futuro, que o estudante peça ajuda a um assistente externo (o QUANTUM ou outro) usando o contexto
pedagógico do app, **sem** que o app dependa do assistente e **sem** que dados pessoais saiam do aparelho sem uma
ação explícita do estudante.

## Requisitos

| # | Requisito | Como o app atende ou vai atender |
|---|---|---|
| R1 | Preservação dos identificadores permanentes | Já em vigor: unidades `Mxx.Uyy`, blocos, objetivos, perguntas `pNN`, exercícios `xNN`, termos por slug, cartões `q:`/`g:`. O build recusa ID removido ou repetido (`dados/ids-publicados.json`). O assistente sempre se refere a itens por esses IDs. |
| R2 | Formato versionado do estado pedagógico | Já em vigor: `esquema` no registro da Universidade e `up-backup/1`. O contexto enviado ao assistente terá formato próprio, `up-contexto/1`. |
| R3 | Função pura `contextoAtual()` | Futuro módulo sem DOM, testável em Node, como `app/migracoes.js`. Ver a seção "Função contextoAtual()". |
| R4 | Um único ponto de integração | Futuro `app/assistente.js`: o único arquivo que conhece o assistente. Nenhuma outra área chama o assistente diretamente. |
| R5 | Funcionamento integral sem o assistente | O app continua completo se esse arquivo não existir, falhar ou estiver desligado. Testes com o assistente ausente. |
| R6 | Nenhum envio automático de dados pessoais | Nada é enviado em segundo plano, ao abrir o app ou num intervalo de tempo. Sem telemetria. |
| R7 | Compartilhamento só por ação do estudante | Cada envio começa num gesto do estudante (tocar em "Perguntar ao assistente"). |
| R8 | Indicação clara do que é compartilhado | Antes de enviar, o app mostra em linguagem simples o que vai: unidade, objetivos, níveis, dificuldades. O estudante pode retirar itens. O conteúdo técnico exato fica em "Detalhes". |
| R9 | Espaço para ícone flutuante movimentável | Reservar na interface uma camada para um ícone que o estudante pode arrastar e esconder, sem cobrir a navegação. Só entra quando houver função real (diretriz: nenhum botão sem funcionalidade). |
| R10 | Possibilidade de interromper a interação | O estudante pode parar a qualquer momento ("Parar"). O que não foi confirmado é descartado. |
| R11 | Sugestões de registro só com confirmação | O assistente pode **sugerir** (por exemplo, uma dificuldade ou uma revisão). O app mostra a sugestão e o estudante confirma, edita ou recusa. Nível D3+ continua exigindo evidência de tarefa inédita (D3, Doc 02 v1.1). |
| R12 | Gravações só pelo núcleo autorizado | Tudo o que for aceito é gravado por `UPNucleo` e pelas funções do app (validação, histórico, cópia), nunca pelo assistente diretamente. |
| R13 | Funcionamento offline preservado | O app segue PWA offline. Sem conexão, a opção do assistente aparece como indisponível e o resto funciona normalmente. |
| R14 | Compatibilidade futura com o contrato `quantum-up v1` | O contrato ainda não está neste repositório. Quando for definido, `up-contexto/1` e as sugestões serão mapeados para ele num documento próprio, com versão, exemplos fictícios e testes de validação. |

## Função `contextoAtual()` (proposta)

Pura e determinística: recebe dados, devolve dados, sem ler a tela nem o armazenamento.

    contextoAtual({ estado, curriculo, unidades, hoje, opcoes }) → {
      formato: 'up-contexto/1',
      geradoEm,                  // data informada (não lida do relógio dentro da função)
      unidadeAtual: 'M01.U03',
      objetivos: [{ id, enunciado, meta, nivelAtual, evidencias: n }],
      dificuldades: [{ objetivoId | conceitoId, descricao, desde }],
      revisoes: { proximas: [...], atrasadas: [...] },
      idiomas: { en: {...}, zh: {...} }   // só se o estudante incluir
    }

- Por padrão sai o **mínimo**: IDs, níveis e datas. Textos pessoais (explicações, anotações, respostas) só entram se
  o estudante marcar.
- Nunca inclui chaves de armazenamento, cópias de segurança, quarentenas nem o backup.
- Testes com dados fictícios: mesmo estado dá o mesmo resultado; itens obsoletos ficam fora; nada pessoal sai sem
  a opção marcada.

## Fluxo previsto (quando for implementado)

1. O estudante toca em "Perguntar ao assistente".
2. O app gera `contextoAtual()` e mostra o resumo: "Vai junto: unidade M01.U03, 3 objetivos e 1 dificuldade". O
   estudante pode retirar itens.
3. Ao confirmar, o contexto vai pelo ponto único de integração (R4). O meio de transporte será decidido em
   deliberação própria, sem servidor pago (Doc 03).
4. A resposta aparece numa área separada, com "Parar" sempre visível.
5. As sugestões de registro aparecem como cartões "Aceitar / Editar / Recusar". O que for aceito é gravado pelo núcleo,
   com a origem anotada ("sugerido pelo assistente, confirmado pelo estudante").

## Fora do escopo agora

- Qualquer implementação, conexão de rede, botão, ícone ou permissão.
- Definir o contrato `quantum-up v1` (depende do repositório do QUANTUM).
- Sincronização entre aparelhos (Fase 5, D10).

## Antes de implementar

- Deliberação da Direção sobre o meio de transporte e o contrato.
- Revisão de privacidade: lista do que pode sair, com o padrão mínimo.
- Testes: sem o assistente, assistente que falha, estudante que interrompe, sugestão recusada, e app offline.
