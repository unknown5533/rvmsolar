---
name: rvm-renewable-design
description: Design, implement, and refine premium interactive corporate websites for RVM Renewable Energy Private Limited using its approved visual references and verified company information.
---

# RVM Renewable Design

Use this skill for design and frontend work on RVM Renewable Energy Private Limited websites. Build real, usable web experiences that express the company’s renewable-energy work with a premium, cinematic visual identity.

## Before designing

- Find and inspect the approved RVM website reference screenshots supplied in the repository or by the user. Treat them as the visual source of truth; derive palette, composition, imagery, and interaction patterns from them. If none are available, inspect the current site and assets, then make a restrained interpretation of the direction below rather than fabricating a reference.
- Inspect the current implementation and repository instructions before changing code. Preserve confirmed company information, project names, locations, figures, and claims. Never invent credentials, project results, statistics, or contact details. If facts are missing, use only clearly identified neutral copy or leave an editable content point.
- Agree the page’s purpose and audience from its existing context. Make design decisions specific to that purpose; do not apply a generic renewable-energy template.

## Visual direction

- Use a dark navy foundation, neon lime green for key actions and energy cues, and a restrained energy-orange accent. Keep text contrast strong and reserve the brightest colors for meaningful emphasis.
- Favor cinematic renewable-energy landscapes and a confident editorial composition. Use asymmetric layouts and sophisticated typography with deliberate hierarchy. Create depth with premium glass effects only where they aid legibility or interaction; avoid turning the page into a stack of translucent cards.
- Give the page one memorable visual idea. Keep supporting sections clear and composed, and remove decoration that does not explain content or support navigation.
- Use supplied, licensed, or appropriately sourced imagery. Generated images may be used as visual assets when suitable, but never use a generated screenshot as the website, page, or final implementation. Build the page from functioning HTML, CSS, and application components.

## Interaction and implementation

- Match the established project stack and conventions. Build actual responsive components and interactions, not a static image or mockup.
- When suitable to the page and the project dependencies, create an interactive 3D India map with Three.js and React Three Fiber. Make regions or markers keyboard accessible, provide a useful non-WebGL fallback, and avoid adding a heavy scene where a simpler map serves the task better.
- Use GSAP for scroll-led storytelling when it improves the narrative. Keep motion purposeful, short, and performant; respect `prefers-reduced-motion` and ensure content remains available without animation.
- Design and check desktop, tablet, and mobile layouts. Provide visible keyboard focus, semantic structure, accessible names, sensible contrast, and touch-friendly controls.
- Keep rendering efficient: optimize imagery and 3D assets, avoid unnecessary dependencies and continuous animation, and provide graceful handling for slow or unsupported graphics.

## Review

- Verify the result in a real browser and capture screenshots at representative desktop, tablet, and mobile sizes. Review the screenshots for visual hierarchy, spacing, clipping, responsive behavior, and consistency with the approved references; fix issues found before reporting completion.
- Check that primary navigation, links, interactive map controls, and calls to action work. Report what was visually checked and any remaining limitation clearly.
