<h1 align="center">Notification Badge</h1>

<p align="center">A notification badge with a diagonal slide and spring pop-in animation.</p>

<div align="center">

[![HTML5](https://img.shields.io/badge/HTML5-orange?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-blue?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-yellow?logo=javascript&logoColor=222)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

</div>

## Features

- Badge slides diagonally onto a notification bell and pops with a spring easing.
- The Animate button toggles the badge open and closed; the bell stays stationary.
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
3. Click **Animate** to show or hide the notification badge.

## Integration Guide

Include the stylesheet and script, then use the original namespaced badge structure:

```html
<link rel="stylesheet" href="style.css">

<button type="button" class="bell" id="bell" aria-label="Notifications" aria-pressed="false" data-badge-open="false">
  <!-- Place the original 16px bell SVG here -->
  <span class="bell-badge" aria-hidden="true">
    <span class="bell-badge-inner">1</span>
  </span>
</button>
<button type="button" class="btn-animate" id="animateButton" aria-pressed="false">Animate</button>

<script src="script.js"></script>
```

Toggle `data-badge-open="true"` or `data-badge-open="false"` on `.bell`. The outer `.bell-badge` slides into position while `.bell-badge-inner` independently scales, fades, and blurs.

## Customization

The original `--p1-*` variables in `style.css` control the slide, pop, fade, blur, offsets, and easing. `.component-shell` sets the centered dark stage and its border radius.

Keep the badge transition rules and `@media (prefers-reduced-motion: reduce)` guard together to preserve the reference behavior.

<div align="center">

<h2 align="center">Author</h2>

<p align="center"><strong>RAHUL DE</strong></p>

<h2 align="center">License</h2>

<p align="center"><a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT"></a></p>

<p align="center"><strong>Created with ❤️ by RAHUL DE</strong></p>

</div>
