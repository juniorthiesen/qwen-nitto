# 🎨 DLY Design System

**Versão:** 1.0.0  
**Última atualização:** 2026  
**Marca:** DLY - Lingeries e Moda Praia

---

## 📋 Índice

1. [Introdução](#introdução)
2. [Princípios de Design](#princípios-de-design)
3. [Cores](#cores)
4. [Tipografia](#tipografia)
5. [Espaçamento](#espaçamento)
6. [Grid & Layout](#grid--layout)
7. [Componentes](#componentes)
8. [Ícones](#ícones)
9. [Imagens & Mídia](#imagens--mídia)
10. [Padrões de Interação](#padrões-de-interação)

---

## 🎯 Introdução

Este Design System foi criado para estabelecer uma linguagem visual coesa e moderna para a DLY, refletindo os valores da marca: **feminilidade, conforto, elegância e confiança**.

### Objetivos
- ✅ Criar consistência visual em todos os pontos de contato
- ✅ Melhorar a experiência do usuário
- ✅ Agilizar o desenvolvimento de novos produtos
- ✅ Fortalecer a identidade da marca

---

## 💡 Princípios de Design

### 1. **Feminino & Empoderador**
Design que celebra a mulher moderna, transmitindo confiança e autoestima.

### 2. **Simples & Elegante**
Limpeza visual com toques sofisticados. Menos é mais.

### 3. **Acessível & Inclusivo**
Experiência usable para todas as pessoas, independentemente de habilidades.

### 4. **Responsivo & Fluido**
Adaptável a qualquer dispositivo ou contexto de uso.

### 5. **Consistente & Familiar**
Padrões reconhecíveis que criam confiança e facilidade de uso.

---

## 🎨 Cores

### Paleta Principal

| Nome | Token | Hex | RGB | Uso |
|------|-------|-----|-----|-----|
| **DLY Rose** | `--color-primary` | `#E85D75` | `rgb(232, 93, 117)` | CTAs, links, destaques |
| **DLY Rose Dark** | `--color-primary-dark` | `#C4455E` | `rgb(196, 69, 94)` | Hover primary |
| **DLY Rose Light** | `--color-primary-light` | `#F8B4C4` | `rgb(248, 180, 196)` | Fundos suaves |
| **Deep Charcoal** | `--color-text-primary` | `#2D3436` | `rgb(45, 52, 54)` | Texto principal |
| **Soft Gray** | `--color-text-secondary` | `#636E72` | `rgb(99, 110, 114)` | Texto secundário |
| **Pure White** | `--color-white` | `#FFFFFF` | `rgb(255, 255, 255)` | Fundos, texto escuro |
| **Warm Sand** | `--color-background` | `#F9F7F6` | `rgb(249, 247, 246)` | Background geral |

### Paleta Semântica

| Nome | Token | Hex | Uso |
|------|-------|-----|-----|
| **Success Green** | `--color-success` | `#00B894` | Confirmações, sucesso |
| **Warning Amber** | `--color-warning` | `#FDCB6E` | Atenção, avisos |
| **Error Red** | `--color-error` | `#D63031` | Erros, alertas críticos |
| **Info Blue** | `--color-info` | `#0984E3` | Informações, dicas |

### Paleta Neutra

| Nome | Token | Hex |
|------|-------|-----|
| **Gray 50** | `--color-gray-50` | `#FAFAFA` |
| **Gray 100** | `--color-gray-100` | `#F5F5F5` |
| **Gray 200** | `--color-gray-200` | `#EEEEEE` |
| **Gray 300** | `--color-gray-300` | `#E0E0E0` |
| **Gray 400** | `--color-gray-400` | `#BDBDBD` |
| **Gray 500** | `--color-gray-500` | `#9E9E9E` |
| **Gray 600** | `--color-gray-600` | `#757575` |
| **Gray 700** | `--color-gray-700` | `#616161` |
| **Gray 800** | `--color-gray-800` | `#424242` |
| **Gray 900** | `--color-gray-900` | `#212121` |

### Gradientes

```css
/* Gradiente Principal */
--gradient-primary: linear-gradient(135deg, #E85D75 0%, #F8B4C4 100%);

/* Gradiente Suave */
--gradient-soft: linear-gradient(180deg, #F9F7F6 0%, #FFFFFF 100%);

/* Gradiente Premium */
--gradient-premium: linear-gradient(135deg, #E85D75 0%, #C4455E 50%, #E85D75 100%);
```

### Acessibilidade de Cores

Todos os combos de cores devem seguir WCAG 2.1 AA:
- **Texto normal:** mínimo 4.5:1 de contraste
- **Texto grande:** mínimo 3:1 de contraste
- **Elementos de UI:** mínimo 3:1 de contraste

---

## 🔤 Tipografia

### Fontes

```css
/* Fonte Principal */
--font-primary: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;

/* Fonte Secundária (Acentos) */
--font-accent: 'Playfair Display', Georgia, serif;

/* Fonte Monospace */
--font-mono: 'Fira Code', 'Courier New', monospace;
```

### Escala Tipográfica

| Nome | Tamanho | Line-height | Peso | Uso |
|------|---------|-------------|------|-----|
| **Display** | `48px / 3rem` | 1.1 | 700 | Hero, títulos impactantes |
| **H1** | `40px / 2.5rem` | 1.2 | 700 | Títulos de página |
| **H2** | `32px / 2rem` | 1.25 | 600 | Seções principais |
| **H3** | `24px / 1.5rem` | 1.3 | 600 | Subseções |
| **H4** | `20px / 1.25rem` | 1.35 | 600 | Cards, componentes |
| **Body Large** | `18px / 1.125rem` | 1.5 | 400 | Texto introdutório |
| **Body** | `16px / 1rem` | 1.6 | 400 | Corpo de texto |
| **Body Small** | `14px / 0.875rem` | 1.5 | 400 | Legendas, detalhes |
| **Caption** | `12px / 0.75rem` | 1.4 | 400 | Microcopy, labels |

### Exemplo de Uso

```html
<!-- Heading -->
<h1 class="text-display">Nova Coleção Verão 2026</h1>
<h2 class="text-h1">Lançamentos Exclusivos</h2>
<h3 class="text-h2">Conforto e Elegância</h3>

<!-- Body Text -->
<p class="text-body">Descubra peças que celebram sua feminilidade.</p>
<p class="text-body-small">Disponível em várias cores e tamanhos.</p>
```

### Hierarquia Visual

```
DISPLAY → H1 → H2 → H3 → H4 → BODY LARGE → BODY → BODY SMALL → CAPTION
   ↓       ↓     ↓     ↓     ↓       ↓          ↓         ↓           ↓
  48px    40px  32px  24px  20px    18px      16px      14px       12px
```

---

## 📐 Espaçamento

### Sistema de Grid Base (8px)

| Token | Valor | Uso |
|-------|-------|-----|
| `--space-1` | `4px` | Micro espaçamentos |
| `--space-2` | `8px` | Elementos compactos |
| `--space-3` | `12px` | Componentes pequenos |
| `--space-4` | `16px` | Padrão entre elementos |
| `--space-5` | `20px` | Seções médias |
| `--space-6` | `24px` | Seções grandes |
| `--space-8` | `32px` | Seções hero |
| `--space-10` | `40px` | Divisões de página |
| `--space-12` | `48px` | Seções principais |
| `--space-16` | `64px` | Máximo mobile |
| `--space-20` | `80px` | Máximo desktop |
| `--space-24` | `96px` | Hero sections |

### Padding de Componentes

```css
/* Botões */
--btn-padding-sm: 8px 16px;
--btn-padding-md: 12px 24px;
--btn-padding-lg: 16px 32px;

/* Cards */
--card-padding: 24px;

/* Containers */
--container-padding-x: 24px;
--container-max-width: 1280px;
```

---

## 📱 Grid & Layout

### Breakpoints

| Nome | Token | Valor | Dispositivo |
|------|-------|-------|-------------|
| **Mobile** | `--bp-xs` | `0px` | < 549px |
| **Mobile Large** | `--bp-sm` | `550px` | 550px - 767px |
| **Tablet** | `--bp-md` | `768px` | 768px - 1023px |
| **Desktop** | `--bp-lg` | `1024px` | 1024px - 1439px |
| **Desktop Large** | `--bp-xl` | `1440px` | ≥ 1440px |

### Container Widths

```css
--container-sm: 540px;
--container-md: 720px;
--container-lg: 960px;
--container-xl: 1140px;
--container-xxl: 1280px;
```

### Grid System

```css
/* Colunas */
--grid-columns: 12;
--grid-gutter: 24px;

/* Mobile first */
@media (min-width: 768px) {
  --grid-gutter: 32px;
}

@media (min-width: 1024px) {
  --grid-gutter: 40px;
}
```

---

## 🧩 Componentes

### Botões

#### Tipos

```css
/* Primary Button */
.btn-primary {
  background-color: var(--color-primary);
  color: var(--color-white);
  border-radius: var(--radius-md);
  padding: var(--btn-padding-md);
  font-weight: 600;
  transition: all 0.2s ease;
}

.btn-primary:hover {
  background-color: var(--color-primary-dark);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(232, 93, 117, 0.3);
}

/* Secondary Button */
.btn-secondary {
  background-color: transparent;
  color: var(--color-primary);
  border: 2px solid var(--color-primary);
  border-radius: var(--radius-md);
  padding: var(--btn-padding-md);
  font-weight: 600;
}

/* Ghost Button */
.btn-ghost {
  background-color: transparent;
  color: var(--color-text-primary);
  padding: var(--btn-padding-md);
}
```

#### Tamanhos

| Tamanho | Altura | Padding | Fonte |
|---------|--------|---------|-------|
| **Small** | `36px` | `8px 16px` | `14px` |
| **Medium** | `44px` | `12px 24px` | `16px` |
| **Large** | `52px` | `16px 32px` | `18px` |

### Cards de Produto

```css
.product-card {
  background: var(--color-white);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
}

.product-card:hover {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  transform: translateY(-4px);
}

.product-card__image {
  aspect-ratio: 3/4;
  object-fit: cover;
}

.product-card__badge {
  position: absolute;
  top: 12px;
  left: 0;
  background: var(--color-primary);
  color: var(--color-white);
  padding: 4px 12px;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
}
```

### Inputs & Formulários

```css
.input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid var(--color-gray-300);
  border-radius: var(--radius-md);
  font-size: 16px;
  font-family: var(--font-primary);
  transition: all 0.2s ease;
}

.input:focus {
  outline: none;
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(232, 93, 117, 0.1);
}

.input--error {
  border-color: var(--color-error);
}
```

### Badges & Tags

```css
.badge {
  display: inline-flex;
  align-items: center;
  padding: 4px 12px;
  border-radius: var(--radius-full);
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.badge--new {
  background: var(--color-primary-light);
  color: var(--color-primary-dark);
}

.badge--sale {
  background: var(--color-error);
  color: var(--color-white);
}

.badge--exclusive {
  background: linear-gradient(135deg, #E85D75, #C4455E);
  color: var(--color-white);
}
```

### Navegação

```css
.navbar {
  height: 80px;
  background: var(--color-white);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.nav-link {
  color: var(--color-text-primary);
  font-weight: 500;
  padding: 8px 16px;
  position: relative;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  width: 0;
  height: 2px;
  background: var(--color-primary);
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

.nav-link:hover::after {
  width: 100%;
}
```

---

## 🎭 Ícones

### Biblioteca

- **Principal:** Phosphor Icons ou Heroicons
- **Fallback:** Font Awesome 6.x

### Tamanhos

| Nome | Tamanho | Uso |
|------|---------|-----|
| **XS** | `16px` | Inline text |
| **SM** | `20px` | Buttons small |
| **MD** | `24px` | Default |
| **LG** | `32px` | Features |
| **XL** | `48px` | Empty states |
| **2XL** | `64px` | Hero illustrations |

### Exemplo de Uso

```html
<!-- Ícone inline -->
<span class="icon icon-sm">
  <i class="ph ph-heart"></i>
</span>

<!-- Ícone em botão -->
<button class="btn btn-primary">
  <i class="ph ph-shopping-cart"></i>
  Adicionar ao Carrinho
</button>
```

---

## 🖼️ Imagens & Mídia

### Proporções

```css
/* Aspect Ratios */
--ratio-square: 1/1;
--ratio-portrait: 3/4;
--ratio-landscape: 4/3;
--ratio-widescreen: 16/9;
--ratio-story: 9/16;
```

### Border Radius

| Token | Valor | Uso |
|-------|-------|-----|
| `--radius-none` | `0` | Sem arredondamento |
| `--radius-sm` | `4px` | Elementos pequenos |
| `--radius-md` | `8px` | Botões, inputs |
| `--radius-lg` | `12px` | Cards |
| `--radius-xl` | `16px` | Modais, drawers |
| `--radius-2xl` | `24px` | Containers grandes |
| `--radius-full` | `9999px` | Avatares, badges |

### Sombras

```css
--shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
--shadow-md: 0 2px 8px rgba(0, 0, 0, 0.08);
--shadow-lg: 0 4px 16px rgba(0, 0, 0, 0.12);
--shadow-xl: 0 8px 24px rgba(0, 0, 0, 0.16);
--shadow-2xl: 0 12px 48px rgba(0, 0, 0, 0.2);

/* Shadow colorida para primary */
--shadow-primary: 0 4px 12px rgba(232, 93, 117, 0.3);
```

---

## ⚡ Padrões de Interação

### Transições

```css
/* Durações */
--transition-fast: 150ms;
--transition-base: 250ms;
--transition-slow: 350ms;

/* Easing */
--ease-in-out: cubic-bezier(0.4, 0, 0.2, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
```

### Estados de Hover

```css
/* Elevação no hover */
.hover-lift {
  transition: transform var(--transition-base) var(--ease-out),
              box-shadow var(--transition-base) var(--ease-out);
}

.hover-lift:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}

/* Scale no hover */
.hover-scale {
  transition: transform var(--transition-base) var(--ease-out);
}

.hover-scale:hover {
  transform: scale(1.02);
}
```

### Loading States

```css
/* Skeleton Loading */
.skeleton {
  background: linear-gradient(
    90deg,
    var(--color-gray-100) 25%,
    var(--color-gray-200) 50%,
    var(--color-gray-100) 75%
  );
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
```

---

## 📦 Tokens CSS (Implementação)

```css
:root {
  /* ===== CORES ===== */
  --color-primary: #E85D75;
  --color-primary-dark: #C4455E;
  --color-primary-light: #F8B4C4;
  --color-text-primary: #2D3436;
  --color-text-secondary: #636E72;
  --color-white: #FFFFFF;
  --color-background: #F9F7F6;
  
  --color-success: #00B894;
  --color-warning: #FDCB6E;
  --color-error: #D63031;
  --color-info: #0984E3;
  
  /* ===== TIPOGRAFIA ===== */
  --font-primary: 'Poppins', -apple-system, BlinkMacSystemFont, sans-serif;
  --font-accent: 'Playfair Display', Georgia, serif;
  
  /* ===== ESPAÇAMENTO ===== */
  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-5: 20px;
  --space-6: 24px;
  --space-8: 32px;
  --space-10: 40px;
  --space-12: 48px;
  --space-16: 64px;
  --space-20: 80px;
  --space-24: 96px;
  
  /* ===== BORDER RADIUS ===== */
  --radius-none: 0;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;
  --radius-2xl: 24px;
  --radius-full: 9999px;
  
  /* ===== SOMBRAS ===== */
  --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
  --shadow-md: 0 2px 8px rgba(0, 0, 0, 0.08);
  --shadow-lg: 0 4px 16px rgba(0, 0, 0, 0.12);
  --shadow-xl: 0 8px 24px rgba(0, 0, 0, 0.16);
  --shadow-2xl: 0 12px 48px rgba(0, 0, 0, 0.2);
  
  /* ===== TRANSIÇÕES ===== */
  --transition-fast: 150ms;
  --transition-base: 250ms;
  --transition-slow: 350ms;
  --ease-out: cubic-bezier(0, 0, 0.2, 1);
  
  /* ===== LAYOUT ===== */
  --container-max-width: 1280px;
  --header-height: 80px;
}
```

---

## 🚀 Guia de Implementação

### Para Desenvolvedores

1. **Instalar tokens CSS** no arquivo global de estilos
2. **Usar componentes** da biblioteca (quando disponível)
3. **Seguir padrões** de nomenclatura BEM ou similar
4. **Testar acessibilidade** com ferramentas como axe ou Lighthouse

### Para Designers

1. **Usar bibliotecas** Figma/Sketch atualizadas
2. **Manter consistência** com os tokens definidos
3. **Documentar** novos padrões quando necessário
4. **Validar** designs com o time de desenvolvimento

---

## 📞 Contato & Contribuição

Para sugestões ou dúvidas sobre este Design System:

- **Email:** contato@dly.com.br
- **GitHub:** [link do repositório]
- **Figma:** [link do arquivo]

---

*© 2026 DLY - Todos os direitos reservados*
