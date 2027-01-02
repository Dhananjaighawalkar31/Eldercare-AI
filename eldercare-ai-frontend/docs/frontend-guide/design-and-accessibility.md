# Design and accessibility

## Visual direction

The public site and workspace use a calm, warm green palette, generous spacing, simple wording, and distinct navigation contexts. The hero illustration is CSS-authored from original shapes. It does not use downloaded stock photography or another service's assets.

Healthcare and caregiving sites were used only to observe broad design lessons: explain the service in plain language, make the main action easy to find, group care tasks clearly, and make it obvious who a page is for. The brand, page copy, layout, CSS, and illustration here are original. Inspiration references: [Honor home care](https://www.honorcare.com/home-care/), [Honor](https://www.honorcare.com/), and [AARP Care Connect](https://www.aarp.org/caregiving/care-connect/?CMP=OTH-DOTORG-CG-CAREGIVING-CARECONNECT).

## Accessibility choices

- Forms use visible labels and built-in input types (`email`, `password`, `date`, `time`, and numeric controls).
- Password visibility buttons have changing accessible names and do not submit the form.
- Navigation uses links; actions use buttons; the mobile menu reports its expanded state.
- Loading and error messages are textual. Error regions use `role="alert"`; success notices use `role="status"` in workspace pages.
- Decorative Lucide icons are marked `aria-hidden` where their adjacent text already explains the action.
- Keyboard focus styles are kept in the base styles; controls can be operated without a pointer.
- Responsive breakpoints stack page sections and collapse navigation for narrow screens.
- `prefers-reduced-motion` disables unnecessary motion in the public site.
- Copy says what backend data is shown and avoids unsupported medical, delivery, or security claims.

## CSS responsibilities

- `src/styles.css`: caregiver workspace and shared baseline styles.
- `src/marketing.css`: public layout, hero art, content sections, account forms, and responsive rules.
- Markup class names define component styling; there is no CSS-in-JS or styling dependency.

When adding a form control, keep a visible label, a practical touch target, an error message near the affected form, and a keyboard-visible focus. Avoid encoding status by color alone.
