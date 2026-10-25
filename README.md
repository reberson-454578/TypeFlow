# TypeFlow

Teste de digitação em português que roda direto no navegador, sem dependências.

## Como usar

Abra o `index.html` no navegador (não precisa de servidor). Escolha a categoria e a duração, digite a palavra destacada e pressione **espaço** para avançar.

## Atalhos

| Tecla | Ação |
| --- | --- |
| `Espaço` | Avança quando a palavra está correta |
| `Esc` | Reinicia com palavras novas |
| `Enter` | Na tela de resultado, repete as mesmas palavras |

## Recursos

- 7 categorias de palavras e durações de 15s, 30s, 60s, 120s ou "até o fim"
- PPM calculado por tempo real, com precisão baseada em todas as teclas digitadas
- Opção "Ignorar acentos" para teclados sem teclas mortas
- Recorde por categoria e duração, além das últimas preferências, salvos no `localStorage`
- Navegação por teclado, foco visível e suporte a `prefers-reduced-motion`

## Estrutura

```
index.html   página e carregamento dos scripts
style.css    estilos e tokens de cor
words.js     bancos de palavras e metadados das categorias
icons.js     ícones SVG inline
script.js    estado, métricas, renderização e eventos
```

Para adicionar uma categoria, inclua a lista em `CATEGORY_BANKS` e o ícone/descrição em `CATEGORY_META` (`words.js`).
