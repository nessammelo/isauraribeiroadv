# Como a redação publica no blog do site novo

Site: repositório GitHub `nessammelo/isauraribeiroadv` (Astro, publicado na Netlify).
Teste: https://isauraribeiroadv.netlify.app (o domínio isauraribeiroadvocacia.com.br será apontado no final).

## Um artigo = um arquivo

Caminho: `src/content/blog/<slug>.md`
O `<slug>` vira o endereço: `/conteudos/<slug>/`. Use letras minúsculas, sem acento, palavras separadas por hífen, curto e com a palavra-chave (ex.: `pensao-atrasada-o-que-fazer`).

```markdown
---
title: "Título do artigo (até ~65 caracteres)"
description: "Resumo para o Google, 1 a 2 frases, até ~155 caracteres."
date: 2026-12-04
category: pensao
draft: true
---

Primeiro parágrafo, direto ao ponto.

## Subtítulo

Texto. **Negrito** para termos importantes.

- item de lista
- outro item
```

### Campos
- `category`: um destes valores exatos: `pensao`, `guarda`, `divorcio`, `inventario`, `bpc-loas`, `direitos-das-maes`.
- `draft: true` = artigo fica escondido no site. Só trocar para `false` (ou apagar a linha) depois que a **Isaura aprovar** e a Vera (revisão OAB) liberar.
- `date`: data da publicação (AAAA-MM-DD).

### Linguagem simples (regra da Isaura)
Todo texto do site e dos artigos precisa ser fácil de entender por qualquer pessoa, mesmo quem estudou só até a 5ª série.
- Frases curtas, uma ideia por frase. Parágrafos de 2 a 3 frases.
- Palavras do dia a dia: "ordem do juiz" em vez de "ofício"; "pai" em vez de "genitor"; "pedir à Justiça" em vez de "ajuizar ação".
- Se precisar usar um termo jurídico (ex.: alimentos gravídicos), explique logo em seguida, em palavras simples.
- Fale direto com a leitora ("você"), com exemplos do dia a dia.
- Teste: leia em voz alta. Se precisar ler duas vezes para entender, simplifique.

### Regras de texto
- Use `##` e `###` para subtítulos (o título principal já vem do `title`; não repita `#`).
- Não colocar assinatura, aviso "conteúdo informativo" nem botão de WhatsApp no texto: o site adiciona tudo isso sozinho, junto com o link para a página da área.
- Provimento 205/2021: sem promessa de resultado, sem casos concretos, sem valores de honorários, sem "especialista", sem superlativos ("guia definitivo", "a melhor").
- Valores e prazos (salário mínimo, limites do BPC etc.) precisam ser conferidos antes de `draft: false`.

### Publicação
Cada envio ao GitHub gasta crédito da Netlify. Os artigos aprovados são juntados e enviados de uma vez, **só quando a Nessa liberar**.
