---
name: Polish National Spirit
colors:
  surface: '#1f0f0f'
  surface-dim: '#1f0f0f'
  surface-bright: '#493434'
  surface-container-lowest: '#190a0a'
  surface-container-low: '#281717'
  surface-container: '#2d1b1b'
  surface-container-high: '#382525'
  surface-container-highest: '#443030'
  on-surface: '#fcdbda'
  on-surface-variant: '#e6bdbc'
  inverse-surface: '#fcdbda'
  inverse-on-surface: '#3f2b2b'
  outline: '#ac8888'
  outline-variant: '#5c3f3f'
  surface-tint: '#ffb3b3'
  primary: '#ffb3b3'
  on-primary: '#680015'
  primary-container: '#dc143c'
  on-primary-container: '#fff1f0'
  inverse-primary: '#bf0030'
  secondary: '#c6c6c7'
  on-secondary: '#2f3131'
  secondary-container: '#454747'
  on-secondary-container: '#b4b5b5'
  tertiary: '#78d6d5'
  on-tertiary: '#003737'
  tertiary-container: '#007d7d'
  on-tertiary-container: '#c9fffe'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#ffdad9'
  primary-fixed-dim: '#ffb3b3'
  on-primary-fixed: '#40000a'
  on-primary-fixed-variant: '#920022'
  secondary-fixed: '#e2e2e2'
  secondary-fixed-dim: '#c6c6c7'
  on-secondary-fixed: '#1a1c1c'
  on-secondary-fixed-variant: '#454747'
  tertiary-fixed: '#95f2f1'
  tertiary-fixed-dim: '#78d6d5'
  on-tertiary-fixed: '#002020'
  on-tertiary-fixed-variant: '#004f4f'
  background: '#1f0f0f'
  on-background: '#fcdbda'
  surface-variant: '#443030'
typography:
  display-lg:
    fontFamily: Anton
    fontSize: 80px
    fontWeight: '400'
    lineHeight: '1.0'
    letterSpacing: 0.02em
  headline-lg:
    fontFamily: Anton
    fontSize: 48px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: 0.02em
  headline-lg-mobile:
    fontFamily: Anton
    fontSize: 36px
    fontWeight: '400'
    lineHeight: '1.1'
    letterSpacing: 0.02em
  headline-md:
    fontFamily: Anton
    fontSize: 32px
    fontWeight: '400'
    lineHeight: '1.2'
    letterSpacing: 0.01em
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '500'
    lineHeight: '1.5'
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.5'
  label-lg:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.1em
  label-sm:
    fontFamily: Hanken Grotesk
    fontSize: 12px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.05em
spacing:
  unit: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 48px
  gutter: 24px
  margin-desktop: 64px
  margin-mobile: 20px
---

## Brand & Style
The design system is engineered to evoke the raw energy of a stadium victory and the disciplined pride of national sports. It targets an audience of passionate fans, athletes, and competitors, moving away from soft aesthetics toward a **Neo-Brutalist Sports** movement. 

The visual language is characterized by aggressive confidence, utilizing high-contrast color blocking and unapologetically sharp geometry. This design system communicates authority, legacy, and the high-stakes atmosphere of a championship final. It avoids all flourishes that do not serve the purpose of information hierarchy or impact.

## Colors
The palette is restricted to a powerful tri-color scheme that mirrors the Polish national identity. 

- **Polish Red (#dc143c):** Used for primary actions, critical highlights, and brand accents. It represents energy and the "heart" of the competition.
- **Crisp White (#ffffff):** Utilized for maximum legibility against dark backgrounds and as a secondary structural color.
- **Deep Black (#0a0a0a):** The foundational canvas. It provides a high-contrast environment that makes the red and white elements "pop" with broadcast-quality intensity.

## Typography
Typography is treated as a structural element. **Anton** is the voice of the system for all headings, demanding attention through its condensed, heavy forms. It should almost always be set in uppercase to reinforce the "victory" aesthetic.

**Hanken Grotesk** provides a sharp, contemporary counterpoint for body copy and data. Its high legibility ensures that even complex sports statistics or technical details remain accessible. Line heights are kept tight to maintain the dense, powerful feel of the layout.

## Layout & Spacing
This design system utilizes a **rigid fixed-grid model**. The layout is built on a 12-column system for desktop and a 4-column system for mobile. 

Spacing is intentional and rhythmic, based on a 4px baseline. Elements are grouped in dense clusters to mimic sports cards and broadcast lower-thirds. Gutters are kept wide (24px) to ensure that despite the heavy borders and bold colors, the content has room to breathe. Components should use "hard" margins—avoiding fluid centering in favor of strong left-aligned or justified structures.

## Elevation & Depth
Depth is not achieved through shadows or light sources, but through **High-Contrast Layering** and **Hard Offsets**. 

1. **Bold Borders:** All interactive or distinct containers must feature a minimum 2px or 4px solid border (White or Primary Red).
2. **Hard Offsets:** Instead of soft shadows, use solid color blocks offset by 4px or 8px to the bottom-right. For example, a Red button may have a solid White "shadow" block behind it.
3. **Tonal Stacking:** Surfaces do not use blurs. Backgrounds are #0a0a0a, and secondary containers use #1a1a1a to create subtle tiering without breaking the brutalist aesthetic.

## Shapes
The shape language is strictly **Sharp (0px)**. There are no rounded corners in this design system. Every button, input field, card, and image container must have 90-degree angles. This reinforces the "unrefined" brutalist edge and the architectural stability of the brand.

## Components
- **Buttons:** Rectangular with a 2px solid border. The "Primary" state is a Red fill with White text. The "Active" state uses the hard-offset shadow technique (a 4px white block appearing behind the button).
- **Cards:** Heavy borders (4px). Backgrounds should be #1a1a1a. Headers within cards should use Anton with a Red bottom border separator.
- **Inputs:** Stark white borders against the dark background. Focus states switch the border to Red with a solid Red offset.
- **Chips/Tags:** Small, rectangular boxes with label-sm typography. Use White text on a Red background for high-priority categories (e.g., "LIVE", "FINAL").
- **Lists:** Separated by 2px solid White lines. Hover states should trigger a full Red background fill for the list item.
- **Trophies/Icons:** Should be stroke-based, using a consistent 2px weight to match the border language of the system.