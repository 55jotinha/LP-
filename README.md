# Estética Automotiva — modelo demonstrativo

Landing page responsiva para uma empresa de estética automotiva. Projeto local em React, TypeScript e Vite, com fotografias geradas para este modelo e otimizadas em WebP.

## Abrir com duplo clique

Abra o [`index.html`](index.html) da raiz. Ele é uma versão autônoma já compilada e funciona diretamente no navegador, inclusive sem servidor local. Mantenha a pasta `public` junto do arquivo para que as fotografias sejam carregadas.

## Executar

```bash
npm install
npm run dev
```

Para verificar a entrega de produção:

```bash
npm run build
npm run preview
```

O comando de build também atualiza automaticamente o `index.html` autônomo da raiz. O arquivo `source.html` é a entrada editável usada pelo Vite.

## Personalizar

Edite [`src/config.ts`](src/config.ts) para trocar nome, logo, cores, textos, serviços, fotografias, avaliações, contatos e SEO. O layout usa `brand.primary` e `brand.secondary` como variáveis CSS.

Defina `contact.whatsapp` apenas com um número real, com DDI e DDD. Enquanto estiver vazio, os botões exibem um aviso de demonstração e a mensagem preparada. Depois de configurado, abrem o WhatsApp com a mensagem geral ou específica do serviço; o botão flutuante aparece automaticamente.

Para publicação, preencha os dados comerciais reais, `seo.url`, cidade/região e altere `seo.indexable` para `true` quando o conteúdo estiver pronto. As metatags HTML são geradas no build a partir da configuração. A seção de avaliações só aparece quando `reviews` contém dados reais.

As imagens locais estão em `public/assets/`. Sua finalidade e os prompts de geração estão em [`ASSETS.md`](ASSETS.md). A comparação de acabamentos é uma simulação visual sobre uma única foto e está identificada assim na página.
