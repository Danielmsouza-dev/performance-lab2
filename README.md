# Performance Lab – Otimização de Galeria de Fotos

## 📊 Resultados Lighthouse (Mobile, Slow 3G)

| Métrica | Before | After | Melhoria |
|---------|--------|-------|----------|
| Performance Score | 53 | 76 | +43% |
| First Contentful Paint | 0.8 s | 0.8 s | – |
| Largest Contentful Paint | 9.2 s | 8.2 s | -11% |
| Cumulative Layout Shift | 0.587 | 0 | -100% |

## 🔧 Melhorias aplicadas
- Redimensionamento e conversão de imagens para WebP (não utilizado, apenas minificação e lazy loading)
- Minificação de CSS/JS
- Remoção de código morto
- Adição de `loading="lazy"` e `width/height`

## 📁 Relatórios completos
- [Before](reports/before-report.html)
- [After](reports/after-report.html)

## 🚀 Como testar
```bash
# Versão não otimizada
cd before && npx serve -l 3002

# Versão otimizada
cd after && npx serve -l 3001
\`\`\`
