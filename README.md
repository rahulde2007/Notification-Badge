<h1 align="center">Notification Badge</h1>

<p align="center">A notification badge with a diagonal slide and spring pop-in animation.</p>

<div align="center">

[![HTML5](https://img.shields.io/badge/HTML5-orange?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-blue?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-yellow?logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

</div>

## Features

- Badge slides diagonally onto a notification bell and pops with a spring easing.
- Clicking the bell toggles the badge open and closed independently of the trigger.
- Original red badge styling, shadows, sizing, and motion timing.
- Reduced-motion support disables the animation and transitions.
- Pure-black page with a centered, responsive `#141414` container.
- No build step, package installation, or external library required.

## Tech Stack

- HTML5
- CSS3
- JavaScript

## Project Setup

1. Open the `Notification Badge` project folder.
2. Open `index.html` in a modern web browser.
3. Click the bell to hide or show the notification badge.

## Integration Guide

Include the stylesheet and script, then use the original namespaced badge structure:

```html
<link rel="stylesheet" href="style.css">

<button type="button" class="bell" id="bell" aria-label="Notifications" aria-pressed="true">
  <!-- Place your bell icon or trigger contents here -->
  <span class="t-badge" id="bellBadge" data-open="true" aria-hidden="true">
    <span class="t-badge-dot">1</span>
  </span>
</button>

<script src="script.js"></script>
```

Toggle `data-open="true"` or `data-open="false"` on `.t-badge`. The badge wrapper controls the slide animation, while `.t-badge-dot` controls the pop, fade, and blur transitions.

## Customization

Edit the badge variables in `style.css` to tune the original motion:

- `--badge-slide-dur` sets the slide duration.
- `--badge-pop-dur` and `--badge-pop-close-dur` set open and close scale durations.
- `--badge-fade-dur` and `--badge-fade-close-dur` set open and close fade durations.
- `--badge-blur` sets the closed blur amount.
- `--badge-offset-x` and `--badge-offset-y` set the diagonal slide offset.
- `--badge-slide-ease`, `--badge-pop-ease`, and `--badge-close-ease` set the motion easing curves.
- `.component-shell` controls the centered dark stage background and border radius.

Keep the `.t-badge`, `.t-badge[data-open]`, `.t-badge-dot`, and `@media (prefers-reduced-motion: reduce)` rules together to preserve the reference behavior.

<div align="center">

<h2 align="center">Author</h2>

<p align="center"><strong>RAHUL DE</strong></p>

<h2 align="center">License</h2>

<p align="center"><a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT"></a></p>

<p align="center"><strong>Created with ❤️ by RAHUL DE</strong></p>

</div>
