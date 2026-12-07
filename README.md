# BRASA Burger

Site completo e responsivo de uma hamburgueria fictícia, criado para portfólio freelancer. Interface em português do Brasil, com React, TypeScript e Tailwind CSS 4.

## Executar localmente

Requisito: Node.js 22.12 ou superior e npm.

```sh
npm install
npm run dev
```

Abra o endereço indicado pelo Vite (normalmente http://localhost:5173).

```sh
npm test        # testes dos cálculos, persistência e composição dos pedidos
npm run build   # verifica TypeScript e gera dist/
npm run preview # serve a compilação local
```

## O que está implementado

- Página inicial com destaque fotográfico, favoritos, apresentação e informações fictícias.
- Cardápio com 12 produtos, busca sem distinção de acentos, categorias e filtro vegetariano.
- Modal com adicionais opcionais, observações, quantidade e preço recalculado.
- Carrinho com edição de quantidades, remoção, estado vazio e persistência em localStorage.
- Entrega com taxa e endereço obrigatório, ou retirada gratuita.
- Resumo organizado, cópia para a área de transferência e encaminhamento ao WhatsApp quando configurado.
- Barra de carrinho no mobile, foco visível, modais nativos com controle de foco e Escape, movimento reduzido.

## Editar produtos e configurações

- `src/data/products.ts`: produtos, categorias e adicionais.
- `src/data/config.ts`: nome, horário, endereço, bairros, taxa e número do WhatsApp.
- `src/index.css`: identidade visual, Tailwind e layouts responsivos.
- `src/lib/order.ts`: regras do carrinho, moeda e geração da mensagem.

Todos os preços são inteiros em centavos: `2990` significa R$ 29,90. A taxa padrão de entrega é `790` (R$ 7,90). A retirada não cobra taxa. Quantidades são limitadas a 20 por combinação. O burger vegetariano oferece somente adicionais vegetarianos.

## Configurar o WhatsApp

No único arquivo `src/data/config.ts`, preencha `STORE.whatsapp` com os dígitos do número real, incluindo 55 e DDD. Não inclua espaços, sinais ou parênteses. Reconstrua e publique após alterar.

Enquanto o valor estiver vazio, nenhum número fictício é utilizado. O cliente pode revisar e copiar o resumo. O botão de envio fica indisponível. Com um número válido, o link `wa.me` abre a mensagem codificada para que o cliente confira e envie; o site não envia mensagens automaticamente.

## Dados e demonstração

Não há backend nem pagamento online. Os itens do carrinho, seus adicionais e as observações dos produtos ficam neste navegador em `brasa-burger:cart:v1`. Nome, endereço e observações gerais do cliente permanecem somente na memória da página, sem persistência. Recarregar preserva a sacola, mas limpa esses dados de atendimento.

A marca, o endereço e os produtos são fictícios. O fluxo demonstra um pedido; não existe integração com uma cozinha ou sistema de despacho.

## Fotografias

Foram geradas 13 imagens originais com a geração integrada do ChatGPT: uma imagem principal horizontal e 12 imagens quadradas individuais. As fotos correspondem aos ingredientes descritos, com luz quente e fundos escuros. As versões otimizadas estão em `public/images`, com 480 e 800px para produtos e 800 e 1440px para o destaque. O conjunto otimizado ocupa aproximadamente 1,6 MB. Imagens fora da primeira tela usam lazy loading e os cards têm textos alternativos.

## Verificação

- 9 testes automatizados: adicionais, multiplicação por quantidade, entrega/retirada, identidade de combinações, restauração inválida, limites, busca e mensagens.
- Navegador: filtros combinados e busca vazia; vegetariano sem carne/bacon; personalização com bacon e cheddar; alteração de quantidade; resumo de retirada sem taxa e resumo de entrega com endereço; cópia; persistência após reload; remoção e estado vazio; foco devolvido e Escape.
- Layout e modal verificados em larguras úteis de 320 e 390px, sem overflow horizontal da página; desktop também revisado.
- Teclado virtual e sensações de toque precisam ser conferidos em aparelho físico; o ambiente de revisão usa navegador.

## Publicação

Vercel detecta o projeto Vite. Build: `npm run build`. Saída: `dist`. A configuração está em `vercel.json`.
