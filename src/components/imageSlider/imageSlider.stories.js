/**
 * @typedef {import('./imageSlider.types').ImageSliderConfigType} ImageSliderConfigType
 * @typedef {import('../imageSlider/imageSlider.js').default} ImageSlider
 * @typedef {import('@storybook/web-components-vite').Meta<ImageSliderConfigType>} Meta
 * @typedef {import('@storybook/web-components-vite').StoryObj<ImageSliderConfigType>} Story
 */

import { attrString } from '@arpadroid/tools';
import { expect } from 'storybook/test';
import { playSetup } from '../gallery/gallery.stories.util.js';

const html = String.raw;

/** @type {Meta} */
const ImageSliderStory = {
    id: 'gallery-image-slider',
    title: 'Gallery/Components/Image Slider',
    component: 'image-slider',
    parameters: {
        layout: 'flexColumn'
    },
    args: {
        id: 'image-slider',
        contentPosition: 'top',
        contentOverlay: true
    },
    play: async ({ canvasElement }) => {
        await playSetup(canvasElement, { galleryTag: 'image-slider', itemTag: 'slider-item' });
    },
    render: args => {
        return html` <image-slider ${attrString(args)}> </image-slider> `;
    }
};

/** @type {Story} */
export const Render = {
    args: {
        id: 'resource-driven-slider',
        contentPosition: 'top',
        contentOverlay: true,
        contentOverlayBg: true,
        contentTheme: 'dark',
        contentPosition: 'bottom'
    }
};

/** @type {Story} */
export const HTMLDriven = {
    parameters: {
        layout: 'flexColumn'
    },
    args: {
        id: 'html-driven-slider',
        contentTheme: 'light'
    },
    play: async () => {},
    render: args => {
        return html`
            <image-slider ${attrString(args)}>
                <slider-item
                    title="Manhattan"
                    image="https://images.unsplash.com/25/black-white-city.jpg?fm=jpg&q=60&w=3500&auto=format&fit=crop"
                    thumbnail="https://images.unsplash.com/25/black-white-city.jpg?fm=jpg&q=60&w=300&auto=format&fit=crop"
                    content-overlay
                    content-theme="light"
                    content-position="bottom"
                    content-overlay-bg
                >
                    is the most densely populated borough of New York City, packing roughly
                    <strong>75,000</strong> people per square mile into about <strong>23 square miles</strong> of land
                </slider-item>

                <slider-item
                    title="Greece"
                    caption="Beauty begins where the eye stops asking for certainty."
                    thumbnail="https://images.unsplash.com/5/greece-2.jpg?fm=jpg&q=60&w=300&auto=format&fit=crop"
                    image="https://images.unsplash.com/5/greece-2.jpg?fm=jpg&q=60&w=3500&auto=format&fit=crop"
                    content-theme="dark"
                    content-position="left"
                    content-align="start"
                    content-overlay
                ></slider-item>
                <slider-item
                    title="The Mountains of the Himalayas"
                    caption="Stillness is not the absence of movement, but the presence of attention."
                    thumbnail="https://images.unsplash.com/8/nepal.jpg?fm=jpg&q=60&w=300&auto=format&fit=crop"
                    image="https://images.unsplash.com/8/nepal.jpg?fm=jpg&q=60&w=3500&auto=format&fit=crop"
                    content-position="left"
                    content-theme="light"
                    content-align="center"
                    content-overlay
                ></slider-item>
                <slider-item
                    title="The Sea"
                    content-theme="light"
                    content-position="bottom"
                    content-overlay
                    content-overlay-bg
                    caption="Every horizon is a question the world chooses to leave open."
                    thumbnail="https://images.unsplash.com/10/sea-shore.jpg?fm=jpg&q=60&w=300&auto=format&fit=crop"
                    image="https://images.unsplash.com/10/sea-shore.jpg?fm=jpg&q=60&w=3500&auto=format&fit=crop"
                ></slider-item>

                <slider-item
                    title="Landscape"
                    content-overlay
                    caption="Light reveals form, but shadow teaches depth."
                    thumbnail="https://images.unsplash.com/12/gladiator.jpg?fm=jpg&q=60&w=300&auto=format&fit=crop"
                    image="https://images.unsplash.com/12/gladiator.jpg?fm=jpg&q=60&w=3500&auto=format&fit=crop"
                    content-theme="light"
                ></slider-item>

                <slider-item
                    title="London"
                    caption="A path becomes meaningful only when we decide to walk it."
                    thumbnail="https://images.unsplash.com/13/unsplash_5243a2eb2bc02_1.JPG?fm=jpg&q=60&w=300&auto=format&fit=crop"
                    image="https://images.unsplash.com/13/unsplash_5243a2eb2bc02_1.JPG?fm=jpg&q=60&w=3500&auto=format&fit=crop"
                    content-theme="light"
                    content-overlay
                    content-position="bottom"
                ></slider-item>

                <slider-item
                    title="Desert"
                    image="https://images.unsplash.com/5/missionpeak.jpg?fm=jpg&q=60&w=3500&auto=format&fit=crop"
                    thumbnail="https://images.unsplash.com/5/missionpeak.jpg?fm=jpg&q=60&w=300&auto=format&fit=crop"
                    content-theme="light"
                    content-position="left"
                ></slider-item>

                <slider-item
                    title="City Scape"
                    image="https://images.unsplash.com/26/city-scape.jpg?fm=jpg&q=60&w=3500&auto=format&fit=crop"
                    thumbnail="https://images.unsplash.com/26/city-scape.jpg?fm=jpg&q=60&w=300&auto=format&fit=crop"
                    content-theme="light"
                    content-position="bottom"
                ></slider-item>

                <slider-item
                    title="Shanghai"
                    image="https://images.unsplash.com/31/8jLdwLg6TLKIQfJcZgDb_Freedom_5.jpg?fm=jpg&q=60&w=3500&auto=format&fit=crop"
                    thumbnail="https://images.unsplash.com/31/8jLdwLg6TLKIQfJcZgDb_Freedom_5.jpg?fm=jpg&q=60&w=300&auto=format&fit=crop"
                    content-theme="light"
                    content-overlay-bg
                    content-position="bottom"
                >
                    Shanghai is home to the world’s largest metro network and more Art Deco architecture than any other
                    city on earth
                </slider-item>
            </image-slider>
        `;
    }
};

/** @type {Story} */
export const Test = {
    args: {
        ...Render.args,
        id: 'image-slider-test'
    },
    play: async ({ step, canvasElement }) => {
        await playSetup(canvasElement, { galleryTag: 'image-slider', itemTag: 'slider-item' });
        const slider = /** @type {ImageSlider} */ (canvasElement.querySelector('image-slider'));
        await slider.onRendered({ patient: true });
        await step('Renders the image preview button', async () => {
            expect(slider).toBeInTheDocument();
        });
    }
};

export default ImageSliderStory;
