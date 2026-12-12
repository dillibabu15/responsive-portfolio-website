---
name: chanhdai-inspired-website
description: Build premium, minimal, pixel-perfect developer portfolio websites inspired by chanhdai.com. Use when creating, redesigning, styling, or improving personal websites, developer portfolios, landing pages, blogs, project showcases, and modern documentation websites.
---

# Chanhdai-inspired website design skill

## 1. Primary objective

Create a premium, modern, minimal, polished developer website inspired by the design language and implementation quality of https://chanhdai.com.

The objective is to achieve a similar level of:

- Visual refinement.
- Clean typography.
- Excellent spacing.
- Minimalist composition.
- Subtle interactions.
- Responsive behavior.
- Component consistency.
- Attention to detail.

Do not blindly copy the original website. Use its design language as inspiration and create a unique identity with the user's own branding, content, images, and projects.

## 2. Design philosophy

Follow these principles:

1. Minimalism over decoration.
2. Typography over unnecessary graphics.
3. Consistent spacing and alignment.
4. Subtle borders instead of heavy shadows.
5. Neutral colors with restrained accent colors.
6. Smooth animations rather than distracting effects.
7. Content-first layouts.
8. Consistent visual hierarchy.
9. Responsive design from the beginning.
10. Every component should feel intentional and polished.

Avoid:

- Generic AI-generated landing page layouts.
- Excessive gradients.
- Excessive rounded cards.
- Oversized decorative elements.
- Unnecessary animations.
- Random colors.
- Inconsistent spacing.
- Emoji-heavy interfaces.
- Unnecessary glassmorphism.
- Excessive drop shadows.

## 3. Technology stack

Prefer the following stack when starting a new project:

- Next.js with App Router.
- React.
- TypeScript.
- Tailwind CSS v4.
- shadcn/ui.
- Motion for React animations.
- Lucide icons.
- MDX when a blog or documentation system is needed.
- next-themes for theme management.

Before installing dependencies, inspect the existing project and reuse its current stack whenever practical.

Do not unnecessarily replace existing technologies.

## 4. Visual design system

### Colors

Use a restrained neutral color palette.

Light theme:

- Background: white or slightly warm off-white.
- Foreground: near-black.
- Secondary text: neutral gray.
- Borders: subtle light gray.
- Muted surfaces: very light gray.
- Accent: one carefully selected brand color.

Dark theme:

- Background: deep charcoal or near-black.
- Foreground: off-white.
- Secondary text: muted gray.
- Borders: subtle dark gray.
- Surfaces: slightly lighter than the background.
- Accent: consistent with the light theme.

Use CSS variables for design tokens. Never hardcode unrelated colors across components.

### Typography

Typography must be one of the strongest elements of the website.

Guidelines:

- Use a clean modern sans-serif font.
- Consider Geist or a similar contemporary typeface.
- Establish clear heading hierarchy.
- Use comfortable line heights.
- Keep body text readable.
- Use restrained font weights.
- Avoid unnecessarily large headings.
- Maintain consistent text widths.

Use typography to create hierarchy rather than relying on decorative elements.

### Spacing

Use a consistent spacing system:

- Establish a centered content container.
- Maintain consistent horizontal page padding.
- Use generous spacing between major sections.
- Keep related elements visually grouped.
- Avoid cramped layouts.
- Maintain consistent vertical rhythm.

### Borders and surfaces

- Prefer thin, subtle borders.
- Use restrained corner radii.
- Avoid excessive shadows.
- Use background contrast to separate sections.
- Keep cards visually lightweight.

## 5. Website architecture

Build a flexible portfolio website with the following possible sections.

### Header and navigation

Create a minimal navigation system featuring:

- Personal logo or name.
- Home navigation.
- About.
- Projects.
- Blog, if applicable.
- Contact.
- Theme toggle.

Requirements:

- Responsive navigation.
- Clear active states.
- Accessible keyboard interactions.
- Subtle hover transitions.
- Consistent alignment.

### Hero section

The hero section should immediately communicate the person's identity.

Include:

- Name.
- Professional role.
- Short introduction.
- Location or availability, if relevant.
- Social links.
- Optional profile image or avatar.

Keep the hero visually clean and typography-focused.

Do not fill the entire viewport with unnecessary graphics.

### About section

Include:

- Personal introduction.
- Professional background.
- Skills and interests.
- Current focus.
- Optional experience timeline.

Keep the content conversational and concise.

### Projects section

Create polished project showcases.

Each project may contain:

- Project title.
- Description.
- Preview image.
- Technology stack.
- Live website link.
- GitHub repository link.

Requirements:

- Consistent image aspect ratios.
- Clear project hierarchy.
- Subtle hover interactions.
- Responsive grid or list.
- Good visual separation.

Never invent project information.

### Experience section

Use a clean chronological layout.

Include:

- Company or organization.
- Position.
- Employment dates.
- Short description.
- Technologies or responsibilities.

### Skills section

Display skills in a restrained and organized layout.

Avoid excessive colorful skill badges.

### Blog section

If blogging is required:

- Use MDX.
- Create clean article layouts.
- Support code highlighting.
- Include publication dates.
- Include reading-friendly typography.
- Add category navigation when useful.

### Contact section

Provide:

- Email contact.
- Social links.
- A clear call to action.

Avoid unnecessarily complicated contact interfaces.

### Footer

Include:

- Copyright.
- Social links.
- Optional location.
- Minimal navigation.

## 6. Animation and interaction

Use Motion for React when appropriate.

Animation principles:

- Subtle entrance animations.
- Smooth opacity transitions.
- Small vertical movement.
- Gentle hover transitions.
- Smooth theme switching.
- Consistent interaction timing.

Suggested duration:

- Small interactions: 150–200ms.
- Standard transitions: 200–350ms.
- Section entrances: 400–600ms.

Avoid:

- Excessive parallax.
- Constant bouncing.
- Distracting animated backgrounds.
- Large unnecessary movement.
- Animations that block interaction.

Respect `prefers-reduced-motion`.

## 7. Component architecture

Build reusable components.

Suggested structure:

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    about/
    projects/
    blog/
  components/
    layout/
      header.tsx
      footer.tsx
      navigation.tsx
    sections/
      hero.tsx
      about.tsx
      experience.tsx
      projects.tsx
      skills.tsx
      contact.tsx
    ui/
  config/
    site.ts
  data/
    projects.ts
    experience.ts
    social-links.ts
  lib/
```

Adapt this structure to the existing project rather than forcing it onto every codebase.

Keep:

- Components reusable.
- Data separate from presentation.
- TypeScript types clear.
- File names descriptive.
- Code easy to maintain.

## 8. Responsive design

Every page must work correctly on:

- Small mobile screens.
- Large mobile screens.
- Tablets.
- Laptops.
- Desktop monitors.
- Wide displays.

Requirements:

- No horizontal overflow.
- Responsive typography.
- Flexible layouts.
- Consistent mobile spacing.
- Properly sized images.
- Touch-friendly interactions.
- Mobile-friendly navigation.

Do not simply shrink desktop layouts to fit mobile.

Design mobile layouts intentionally.

## 9. Theme switching

Implement complete light and dark themes.

Requirements:

- Consistent theme tokens.
- Theme persistence.
- No flashing incorrect theme on initial load when avoidable.
- Correct border and surface contrast.
- Accessible theme toggle.
- All components must support both themes.

## 10. Image and asset guidelines

- Use high-quality project screenshots.
- Maintain consistent image ratios.
- Use optimized image formats.
- Provide appropriate alt text.
- Prevent layout shifts.
- Use Next.js Image where appropriate.

Do not use random stock images to fill empty sections.

Use the user's real content and assets whenever available.

## 11. Accessibility and performance

Accessibility:

- Semantic HTML.
- Proper heading hierarchy.
- Keyboard accessibility.
- Visible focus states.
- Accessible navigation.
- Sufficient color contrast.
- Descriptive image alt text.

Performance:

- Optimize images.
- Avoid unnecessary dependencies.
- Minimize client-side JavaScript.
- Prefer server components when appropriate.
- Lazy-load noncritical content.
- Avoid unnecessary re-renders.

SEO:

- Proper page metadata.
- Open Graph metadata.
- Descriptive titles.
- Sitemap and robots configuration where appropriate.
- Structured data when relevant.

## 12. Development workflow

Whenever this skill is activated:

Step 1: Inspect the existing project.

Identify:

- Framework.
- Existing dependencies.
- Folder structure.
- Styling system.
- Existing components.
- Available assets.
- Current pages.

Step 2: Understand the user's requirements.

Determine:

- Website purpose.
- Personal branding.
- Required sections.
- Content availability.
- Preferred functionality.

Do not invent personal details.

Step 3: Establish the design system.

Define:

- Typography.
- Colors.
- Spacing.
- Container widths.
- Border styles.
- Theme tokens.
- Responsive breakpoints.

Step 4: Build the page structure.

Implement:

- Header.
- Hero.
- Main sections.
- Project showcases.
- Footer.

Step 5: Implement interactions.

Add:

- Navigation behavior.
- Theme switching.
- Hover states.
- Subtle animations.
- Responsive mobile navigation.

Step 6: Refine the design.

Check:

- Alignment.
- Typography.
- Spacing.
- Borders.
- Image ratios.
- Component consistency.
- Mobile appearance.

Step 7: Verify the result.

Run available:

- Type checks.
- Linting.
- Production build.
- Responsive checks.

Fix errors before considering the implementation complete.

## 13. Design quality checklist

Before finishing any website, verify:

- The website looks premium and intentional.
- The layout is clean and minimal.
- Typography is consistent.
- Spacing is consistent.
- Colors follow the design system.
- Light theme works.
- Dark theme works.
- Header is responsive.
- Hero section communicates the identity.
- Projects look polished.
- Hover interactions work.
- Animations are subtle.
- Mobile layout is properly designed.
- No horizontal overflow.
- Accessibility has been considered.
- No placeholder content remains.
- No unnecessary components or dependencies exist.

## 14. Most important instruction

Do not produce a generic portfolio template.

Aim for the design quality of chanhdai.com: thoughtful typography, precise spacing, refined minimalism, subtle interactions, elegant component composition, and excellent responsive behavior.

The final website should feel like a professionally designed personal website, not a generic AI-generated landing page.

Use the reference as design inspiration, but always create original branding and personalized content.

## How to use this skill

1. Create the folder `skills/chanhdai-inspired-website/`.
2. Save the content as `SKILL.md`.
3. Make the skill available to your coding agent using its supported skills directory or configuration.
4. Ask your coding agent:

> Read and activate the chanhdai-inspired-website skill. Inspect my existing project and redesign my website using this design philosophy. Preserve my personal content and branding.

Important: The original repository is MIT licensed, but its author's name and logo are separately protected by its trademark policy. Use your own identity and branding.
