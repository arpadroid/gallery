# README - **_`@arpadroid/gallery`_**

![version](https://img.shields.io/badge/version-1.1.3-lightblue)
![node version](https://img.shields.io/badge/node-%3E%3D22.22.0-lightyellow)
![npm version](https://img.shields.io/badge/npm-%3E%3D10.9.3-pink)

> **_Links:_** 🌐 [Repository](https://github.com/arpadroid/gallery) | 📝 [Changelog](CHANGELOG.md) | 🐛 [Issues](https://github.com/arpadroid/gallery/issues) | 📋 [Custom Elements](custom-elements.json) | 🤝 [Contributing](#contributing)

> Image gallery and slider web components for Arpadroid applications.

<details class="toc">
<summary><strong>📑 Table Of Contents</strong></summary>

- [Installation](#-installation)
- [Quick Start](#-quick-start)
- [Component Options](#-component-options)
- [Public API](#-public-api)
- [Package Subpaths](#-package-subpaths)
- [Development](#-development)
- [Contributing](#-contributing)
- [License](#-license)

</details>

## 📦 Installation

```bash
npm install @arpadroid/gallery
```

Node.js 22.22 or newer and npm 10.9.3 or newer are supported. Import the package once to register its custom elements.

```html
<script type="module">
    import '@arpadroid/gallery';
</script>
```

## 🚀 Quick Start

### Gallery from HTML

This is the simplest Storybook pattern: add `<gallery-item>` children directly inside `<arpa-gallery>`. `thumbnail` and `image` accept the same local or remote URL formats.

```html
<script type="module">
    import '@arpadroid/gallery';
</script>

<arpa-gallery id="art-gallery" thumbnails-position="bottom">
    <gallery-item
        id="guernica"
        title="Guernica by Pablo Picasso (1937)"
        image="/test-assets/artworks/guernica.jpg"
        thumbnail="/test-assets/artworks/guernica.jpg"
    >
        <arpa-zone name="caption">
            Picasso's mural for the 1937 World's Fair in Paris became a powerful antiwar statement.
        </arpa-zone>
    </gallery-item>

    <gallery-item
        id="blue-ii"
        title="Blue II by Joan Miró (1961)"
        image="/test-assets/artworks/blue-ii.jpg"
        thumbnail="/test-assets/artworks/blue-ii.jpg"
    >
        <arpa-zone name="caption"> A study of blue forms, shape, movement, and Surrealist imagery. </arpa-zone>
    </gallery-item>
</arpa-gallery>
```

The gallery controls are rendered automatically. `thumbnails-position` accepts `bottom`, `top`, `left`, or `right`.

### Full-screen image slider

Use `<image-slider>` for a content-overlaid slider. `<slider-item>` exposes the same `title`, `caption`, `image`, and `thumbnail` fields plus slider-specific layout attributes.

```html
<script type="module">
    import '@arpadroid/gallery';
</script>

<image-slider id="travel-slider" content-theme="light" content-position="bottom" content-overlay>
    <slider-item
        title="Greece"
        caption="Beauty begins where the eye stops asking for certainty."
        thumbnail="https://images.unsplash.com/5/greece-2.jpg?fm=jpg&q=60&w=300&auto=format&fit=crop"
        image="https://images.unsplash.com/5/greece-2.jpg?fm=jpg&q=60&w=1400&auto=format&fit=crop"
        content-theme="dark"
        content-position="left"
        content-overlay
    ></slider-item>

    <slider-item
        title="The Sea"
        caption="Every horizon is a question the world chooses to leave open."
        thumbnail="https://images.unsplash.com/10/sea-shore.jpg?fm=jpg&q=60&w=300&auto=format&fit=crop"
        image="https://images.unsplash.com/10/sea-shore.jpg?fm=jpg&q=60&w=1400&auto=format&fit=crop"
        content-theme="light"
        content-position="bottom"
        content-overlay
        content-overlay-bg
    ></slider-item>
</image-slider>
```

### Wait for a component to render

Custom elements may finish rendering asynchronously. Await `onRendered` in application code when timing matters:

```javascript
const gallery = document.querySelector('#art-gallery');
await gallery.onRendered({ patient: true });

const slider = document.querySelector('#travel-slider');
await slider.onRendered({ patient: true });
```

## 🖼️ Component Options

### Gallery attributes

| Attribute               | Values                           | Default                  | Purpose                                |
| ----------------------- | -------------------------------- | ------------------------ | -------------------------------------- |
| `thumbnails-position`   | `bottom`, `top`, `left`, `right` | `bottom`                 | Places the thumbnail rail              |
| `activity-timeout`      | milliseconds                     | `3000`                   | Hides active controls after inactivity |
| `play-interval`         | seconds                          | `5`                      | Sets the autoplay interval             |
| `autoplay`              | boolean attribute                | `false`                  | Starts playback during initialization  |
| `controls-hidden-class` | CSS class name                   | `gallery--hide-controls` | Sets the inactive controls class       |

### Slider attributes

| Attribute            | Values                           | Purpose                         |
| -------------------- | -------------------------------- | ------------------------------- |
| `content-position`   | `top`, `bottom`, `left`, `right` | Positions item content          |
| `content-align`      | `start`, `center`, `end`         | Aligns item content             |
| `content-theme`      | `dark`, `medium`, `light`        | Sets item content contrast      |
| `content-overlay`    | boolean attribute                | Overlays content over the slide |
| `content-overlay-bg` | boolean attribute                | Adds an overlay background      |
| `content-weight`     | `thin`, `normal`, `bold`         | Controls content text weight    |

## 📦 Public API

```javascript
import { Gallery, GalleryItem, ImageSlider, SliderItem } from '@arpadroid/gallery';
```

TypeScript configuration types are exported by the package declarations:

```typescript
import type {
    GalleryConfigType,
    GalleryItemConfigType,
    ImageSliderConfigType,
    SliderItemConfigType
} from '@arpadroid/gallery';
```

The package also exports the gallery controls and shared gallery classes; the package manifest and `custom-elements.json` describe the complete registered element surface.

## 🎨 Package Subpaths

Build configuration:

```javascript
import '@arpadroid/gallery/arpadroid.config';
```

Theme asset paths:

```text
@arpadroid/gallery/themes/default
@arpadroid/gallery/themes/dark
@arpadroid/gallery/themes/mobile
```

The package is ESM-only and ships browser-side custom elements with TypeScript declarations.

## 🧑‍💻 Development

```bash
npm ci
npm run clean
npm run build
npm run check:types
npm run lint
npm test
```

## 🤝 Contributing

Issues and contribution requests should be submitted through the [repository issue tracker](https://github.com/arpadroid/gallery/issues).

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.
