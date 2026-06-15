---
name: PRL-Neo-Brutalism
colors:
  surface: '#141313'
  surface-dim: '#141313'
  surface-bright: '#3a3939'
  surface-container-lowest: '#0e0e0e'
  surface-container-low: '#1c1b1b'
  surface-container: '#201f1f'
  surface-container-high: '#2b2a2a'
  surface-container-highest: '#353434'
  on-surface: '#e5e2e1'
  on-surface-variant: '#c4c7c7'
  inverse-surface: '#e5e2e1'
  inverse-on-surface: '#313030'
  outline: '#8e9192'
  outline-variant: '#444748'
  surface-tint: '#c9c6c5'
  primary: '#c9c6c5'
  on-primary: '#313030'
  primary-container: '#0a0a0a'
  on-primary-container: '#7b7979'
  inverse-primary: '#5f5e5e'
  secondary: '#c8c6c5'
  on-secondary: '#313030'
  secondary-container: '#474746'
  on-secondary-container: '#b7b5b4'
  tertiary: '#cac6c3'
  on-tertiary: '#32302f'
  tertiary-container: '#0b0a09'
  on-tertiary-container: '#7c7977'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#e5e2e1'
  primary-fixed-dim: '#c9c6c5'
  on-primary-fixed: '#1c1b1b'
  on-primary-fixed-variant: '#474646'
  secondary-fixed: '#e5e2e1'
  secondary-fixed-dim: '#c8c6c5'
  on-secondary-fixed: '#1c1b1b'
  on-secondary-fixed-variant: '#474746'
  tertiary-fixed: '#e6e1df'
  tertiary-fixed-dim: '#cac6c3'
  on-tertiary-fixed: '#1d1b1a'
  on-tertiary-fixed-variant: '#484645'
  background: '#141313'
  on-background: '#e5e2e1'
  surface-variant: '#353434'
typography:
  headline-xl:
    fontFamily: Anton
    fontSize: 80px
    fontWeight: '400'
    lineHeight: 80px
  headline-lg:
    fontFamily: Anton
    fontSize: 48px
    fontWeight: '400'
    lineHeight: 48px
  headline-lg-mobile:
    fontFamily: Anton
    fontSize: 36px
    fontWeight: '400'
    lineHeight: 36px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-mono:
    fontFamily: Courier Prime
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 1px
  button-text:
    fontFamily: Anton
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 20px
    letterSpacing: 1px
spacing:
  unit: 4px
  gutter: 24px
  margin: 32px
  container-max: 1280px
---

## Brand & Style
This design system captures a collision between the bureaucratic austerity of 1980s Poland and the high-energy defiance of Neo-Brutalism. The aesthetic is "Socialist-Era Vaporwave"—blending the clunky, utilitarian grit of PRL (People's Republic of Poland) tourism posters with the neon-soaked intensity of modern web3 and gaming culture.

The UI is unapologetically loud, ironic, and high-contrast. It utilizes "Meme-Ready" visual language: heavy strokes, jarring color offsets, and intentional digital "imperfections" like grain and noise. The emotional response is one of nostalgic irony—it feels like a classified government document found at an illegal underground rave in 1987 Warsaw.

**Key Stylistic Pillars:**
- **Neo-Brutalism:** Heavy 4px borders, non-traditional layouts, and zero-softness corners.
- **PRL Camp:** Use of typewriter textures, stamp-like overlays, and bureaucratic "approved" badges.
- **Digital Decay:** Subtle film grain overlays and neon outer glows on interactive elements to create depth without using traditional shadows.

## Colors
The palette is rooted in a "Deep-Night" dark mode, providing a void-like backdrop for aggressive neon accents. 

- **The Base:** `#0a0a0a` serves as the primary canvas. Containers use `#1a1a1a` to create a subtle distinction, but they are always defined by high-contrast white or neon borders.
- **The Neons:** Pink, Cyan, and Green are used for "State-Critical" information and interactivity. They should never be used as text colors for long-form reading, only for headers, buttons, and status indicators.
- **Contrast:** White is used strictly for borders and primary body text to maintain maximum legibility against the dark void.

## Typography
Typography is used as a structural element. 

- **Headlines (Anton):** Always uppercase. These should feel like propaganda slogans. Use negative letter-spacing (-2%) for the largest sizes to create a "wall of text" effect.
- **Body (Inter):** Clean and neutral. It acts as the "straight man" to the humor of the headlines. It ensures the content remains readable amidst the visual chaos.
- **The "Bureaucrat" Accent (Courier Prime):** Used for metadata, captions, and "Official" stamps. This font should evoke the feeling of a typed manifest or a ration card. Use it sparingly for stylistic contrast.

## Layout & Spacing
The layout follows a rigid, industrial grid. Everything is built on a 4px baseline to ensure borders and elements align perfectly without "sub-pixel" blurring.

- **Grid:** A 12-column fluid grid for desktop, switching to a single column for mobile. 
- **The "Sticker" Offset:** Instead of standard padding, elements often use an "intentional offset" where a box is placed 4px-8px away from its border or background shadow, creating a layered, paper-on-paper look.
- **Borders:** All primary containers must have a minimum 3px solid border. Interaction states (hover) should increase border thickness or change color to one of the neons.

## Elevation & Depth
In this design system, depth is not achieved through light and shadow, but through **Hard Offsets** and **Neon Glows**.

- **Hard Shadows:** Use a solid color (usually the primary neon of the section) shifted 6px down and 6px right. No blur. This is the "Neo-Brutalist" shadow.
- **Inner Glows:** For active states, use a tight, high-intensity neon outer glow (`0px 0px 15px`) to simulate a buzzing neon sign.
- **Texture:** Apply a global noise/grain SVG filter at 3% opacity over the entire UI to kill the "digital perfection" and mimic printed posters.

## Shapes
The shape language is strictly **Sharp (0)**. There are no rounded corners in this system. Every button, input, and container is a perfect rectangle or square. This reinforces the "Brutalist" architecture and the rigid bureaucracy of the PRL era.

For special "Stamps" (e.g., "APPROVED" or "REJECTED"), use a 45-degree rotation to break the grid and create a sense of manual placement.

## Components
- **Buttons:** Large, rectangular, with a 4px black border. On hover, the button shifts 4px up and 4px left, revealing a solid neon-colored "Hard Shadow" underneath.
- **Input Fields:** Black background with a white 3px border. The label should be in `label-mono` (Courier Prime) sitting atop the border like a file tab.
- **Cards:** Heavy borders. Headers within cards should have a solid neon background with black Anton text.
- **Chips/Badges:** Designed to look like rubber stamps or perforated ration tickets. Use `label-mono` and dashed borders.
- **Checkboxes:** Simple squares. When checked, they fill with a neon "X" rather than a checkmark, resembling a manual bureaucratic tally.
- **The "Censored" Bar:** Use black rectangular blocks to partially obscure decorative text or images for stylistic effect, echoing "State Censorship" irony.