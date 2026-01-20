# Development Tests: The Alex Styles Portfolio Website

---

## Final Testing Plan
This checklist covers every feature and interaction after Phase 3. Record results (Pass/Fail + notes) for each item during the final validation sweep.

#### 1. Layout & Responsiveness
###### Viewport Sweeps
- 1440px: header alignment, hero split grid, 3-col portfolio, contact columns.
- 1280px: sticky header, hero ratio, 3-col portfolio integrity, footer inline links.
- 1024px: confirm breakpoint transition to 2-column hero/about, 3-col portfolio, modal width <= 640px.
- 900px: hero visual still beside copy, portfolio now 2 columns, contact intro/form align top.
- 768px: hero grid shifts to stacked layout with CTA prominence, portfolio remains 2 columns, footer wrap check.
- 600px: hero visual below content, actions stacked, contact single column padding >= var(--space-3).
- 480px: shell gutters ~0.75rem, buttons full width, tooltip text legible.
- 360px: no horizontal scroll, metrics stack elegantly, modal fits viewport height with scrollable body.

#### 2. Hero & Navigation Interactions
- Skip link focus/landing below sticky header.
- Smooth scroll buttons (`See selected work`, `Back to top`) animate correctly and respect reduced-motion preference.
- Tooltip on header CTA displays message on hover/focus, positions within viewport, hides on blur/mouseleave.
- Tooltip on hero text button behaves identical across pointer + keyboard use.

#### 3. Portfolio Modal / Lightbox
- "View details" button opens modal, focus moves to modal content.
- Focus trap keeps tabbing within modal; Shift+Tab loops as expected.
- Close modal via close button, ghost button, backdrop click, and `Esc` key.
- Upon close, focus returns to the triggering button.
- Modal content scrolls if taller than viewport; background scroll locked (visual check) and overlay contrast meets WCAG.

#### 4. Scroll Reveal Animations
- Elements with `reveal-on-scroll` fade in when entering viewport and do not re-trigger after visible.
- On browsers without IntersectionObserver or when reduced-motion is enabled, elements load already visible (no animation jump).

#### 5. Tooltips & Microcopy
- Tooltip text announced by screen readers via `aria-describedby` on triggers.
- Tooltips remain visible for keyboard users while focused and disappear on blur.
- Rapid hover between triggers does not leave orphaned tooltips.

#### 6. Visual Refinements
- Gradient CTAs maintain contrast > 4.5:1 on text.
- Button underline animation stays ≤400ms; `prefers-reduced-motion` disables transition.
- Project card hover changes (lift + background shift) render smoothly without causing layout shift.
- Typography adjustments (hero/about headings letter-spacing) render consistently across breakpoints.

#### 7. Contact Form & Footer
- Form fields retain `aria-describedby` linkage to helper text.
- Focus outline is visible on all inputs/buttons, including ghost buttons inside modal.
- External links (social/footer) continue to open in new tabs with `rel="noreferrer"`.

#### 8. Accessibility & Performance
- Keyboard-only run: reach every interactive element (header CTA, hero button, modal controls, tooltip triggers) without traps.
- Screen reader labels: modal `aria-labelledby` + `aria-describedby` read correctly; tooltip content not repeated redundantly.
- Reduced-motion test: OS-level preference disables reveal animations, tooltip fades, button underline transitions.
- Basic performance sweep: verify no new console errors, network waterfall still limited to existing assets.

#### 9. Regression Checks
- Compare against Phase 2 reference to ensure responsive utilities (`section-pad`, `grid-responsive`, `flow-stack`) still applied consistently.
- Validate that phase summaries and testing docs are updated and accessible from repo root.

---

## Phase 1 CSS Foundations Testing Checklist
Use this checklist to verify the foundational HTML and CSS delivered in Phase 1. Execute items in order; record pass/fail notes beside each checkbox.

#### 1. Test Setup
- [ ] Open the project in a modern browser (Chrome/Edge/Safari).
- [ ] Clear browser cache or use a hard reload to avoid stale CSS.
- [ ] Ensure OS-level reduced-motion preference is toggled both on and off for animation validation.

#### 2. Layout & Structure
###### 1440px (Desktop Wide)
- [ ] All main sections (Hero, About, Portfolio, Contact, Footer) are present and visually distinct.
- [ ] Hero section displays headline, subtitle, and CTA button with large, confident typography.
- [ ] About section uses a two-column layout (image + text) with placeholder content.
- [ ] Portfolio grid renders 3 columns with 6+ cards, each showing title, category, blurb, and image.
- [ ] Contact section displays a form with name, email, message fields, and helper text.
- [ ] Footer includes social links and copyright.

###### 1024px (Standard Desktop)
- [ ] Layout remains consistent; no overflow or broken columns.
- [ ] Portfolio grid maintains 3 columns; About and Contact sections retain two-column structure.

###### 768px (Tablet)
- [ ] Portfolio grid begins to stack or reduce columns (anticipate Phase 2, but check for no layout breakage).
- [ ] About and Contact sections remain readable and visually separated.

###### 360px (Mobile)
- [ ] All sections are visible and stack vertically; no horizontal scrolling required.
- [ ] Buttons and form fields expand to fit mobile width.
- [ ] Footer links stack or remain accessible.

#### 3. Visual & Interaction Checks
- [ ] CSS custom properties are used for palette, typography, spacing, and shadows (inspect in dev tools).
- [ ] Global reset/base styles (box-sizing, body typography) are applied.
- [ ] Layout utilities (wrappers, grid/flex helpers) are present and used.
- [ ] Hero section features a subtle gradient background and styled CTA button.
- [ ] About image uses a mask/shape (e.g., circle, squircle, or custom clip-path).
- [ ] Portfolio cards and buttons have hover transitions and fade-in animations (≤400ms), with `prefers-reduced-motion` guard.
- [ ] Contact form uses card-style treatment with labeled inputs and visible focus states.

#### 4. Accessibility & Performance
- [ ] All images include descriptive `alt` text and `loading="lazy"`.
- [ ] Color contrast meets WCAG AA standards (test with dev tools or online checker).
- [ ] Focus styles are visible for all links, buttons, and inputs.
- [ ] No unused or redundant CSS selectors present; file is organized with comments for complex sections only.

#### 5. Regression Guard
- [ ] Confirm that all Copilot-generated code has been reviewed and refined as needed.
- [ ] Document any issues discovered, noting whether Copilot assistance is needed for fixes.

---

## Phase 2 Responsive Testing Checklist
Use this list to verify the responsive enhancements delivered in Phase 2. Execute items in order; record pass/fail notes beside each checkbox.

#### 1. Test Setup
- [ ] Open the project in a modern browser (Chrome/Edge/Safari) with dev tools available.
- [ ] Ensure OS-level reduced-motion preference is toggled both on and off for validation.
- [ ] Clear browser cache or use a hard reload to avoid stale CSS.

#### 2. Layout & Breakpoint Sweeps
###### 1440px (Desktop Wide)
- [ ] Header stays sticky, logo/nav/CTA align on one row with adequate spacing.
- [ ] Hero grid uses 2-column layout (copy 2fr, visual 1.2fr) with metrics in a 3-column row.
- [ ] Portfolio grid renders 3 columns with consistent gaps; hover states animate smoothly.
- [ ] Contact section displays intro + form in 1.1fr/0.9fr columns; helper text aligns under the form.

###### 1280px–1024px (Standard Desktop)
- [ ] Header/hero layout remains two columns; CTA buttons keep inline layout.
- [ ] Portfolio grid keeps 3 columns without overflow.
- [ ] Footer links align horizontally with even spacing.

###### 900px–768px (Tablet Landscape)
- [ ] Hero reflows to 3:2 ratio columns; hero visual remains beside content.
- [ ] About section restores true two-column layout with media + text.
- [ ] Portfolio grid shifts to exactly 2 columns; cards maintain equal heights.
- [ ] Contact grid shows intro and form side-by-side with consistent top alignment.

###### 600px (Tablet Portrait / Large Mobile)
- [ ] Header/nav wrap gracefully; nav links center-align and remain tappable.
- [ ] Hero visual drops below content; actions stack vertically with balanced spacing.
- [ ] Portfolio grid collapses to 1 column; no horizontal scrolling occurs.
- [ ] Contact card switches to single column; padding stays ≥ var(--space-3).

###### 480px & 360px (Small Mobile)
- [ ] Shell gutters tighten but maintain at least 0.75rem padding per side.
- [ ] Buttons expand full-width without clipping; focus rings remain visible.
- [ ] Footer links stack vertically with proper spacing.
- [ ] No text overlaps or truncation in metrics or contact details.

#### 3. Interaction & Accessibility Checks
- [ ] Skip link appears when focused and lands correctly below the sticky header.
- [ ] Smooth scroll triggers (CTA, "Back to top") navigate to correct sections without jitter.
- [ ] Keyboard navigation hits all interactive elements in logical order; focus outlines meet contrast guidelines.
- [ ] Reduced-motion preference suppresses hover/entrance animations for cards/buttons.

#### 4. Form & Content Verification
- [ ] Contact form fields stack vertically on mobile and horizontally on desktop, retaining labels near inputs.
- [ ] Helper text remains visible and associated with the form via `aria-describedby`.
- [ ] External links (social, footer) include `rel="noreferrer"` and open in new tabs.

#### 5. Regression Guard
- [ ] Compare against Phase 1 visuals to ensure color palette, typography, and animations remain consistent.
- [ ] Confirm new utilities (`section-pad`, `grid-responsive`, `flow-stack`) are applied correctly across sections without duplication.
- [ ] Document any issues discovered, noting whether Copilot assistance is needed for fixes.

---

## Phase 3 UI/UX Polish Testing Checklist
Use this checklist to verify the interactive and visual enhancements delivered in Phase 3. Execute items in order; record pass/fail notes beside each checkbox.

#### 1. Test Setup
- [ ] Open the project in a modern browser (Chrome/Edge/Safari) with dev tools available.
- [ ] Ensure OS-level reduced-motion preference is toggled both on and off for validation.
- [ ] Clear browser cache or use a hard reload to avoid stale CSS/JS.

#### 2. Layout & Breakpoint Sweeps
###### 1440px (Desktop Wide)
- [ ] Modal dialog opens from at least one portfolio card, overlays content, and is centered with correct sizing.
- [ ] Tooltip microcopy appears on navigation or CTA icons, positioned without layout shift.
- [ ] Scroll-reveal animations trigger for cards/metrics, but are suppressed if reduced motion is enabled.
- [ ] Typography and color hierarchy reflect updated tokens and gradients; vertical rhythm is consistent.

###### 1280px–1024px (Standard Desktop)
- [ ] Modal and tooltips remain legible and accessible; modal scales down appropriately.
- [ ] Portfolio and contact layouts remain visually balanced with new enhancements.

###### 900px–768px (Tablet Landscape)
- [ ] Modal and tooltips adapt to smaller viewport; no content is clipped or overflows.
- [ ] Scroll-reveal and hover/focus states remain visible and accessible.

###### 600px (Tablet Portrait / Large Mobile)
- [ ] Modal dialog fits within viewport, with close controls accessible.
- [ ] Tooltips reposition to avoid off-screen rendering.
- [ ] Buttons and links retain enhanced hover/focus states.

###### 480px & 360px (Small Mobile)
- [ ] Modal and overlays are fully usable; content scrolls if needed.
- [ ] Tooltips and micro-interactions do not obstruct main content.
- [ ] No text or controls are truncated in modal, tooltip, or main UI.

#### 3. Interaction & Accessibility Checks
- [ ] Modal supports keyboard navigation: focus trap, ESC/backdrop close, and returns focus to trigger.
- [ ] Tooltips are accessible via keyboard and have visible focus alternatives.
- [ ] All hover-dependent cues have focus-visible alternatives.
- [ ] Reduced-motion preference disables all new transitions/animations.
- [ ] All interactive elements (modal, tooltips, buttons) have appropriate ARIA labels/roles.

#### 4. Visual & Performance Verification
- [ ] Typography refinements (clamp, letter-spacing, paragraph spacing) are visible across breakpoints.
- [ ] Accent gradients and color hierarchy are applied to CTAs and overlays without breaking contrast.
- [ ] Spacing utilities (`section-pad`, `flow-stack`) accommodate new components without layout breaks.
- [ ] No new images/SVGs cause excessive load; non-essential scripts are deferred.

#### 5. Regression Guard
- [ ] Confirm all Phase 1/2 tokens, utilities, and accessibility hooks remain intact.
- [ ] Document any issues discovered, noting whether Copilot assistance is needed for fixes.


