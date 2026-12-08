/**
 * @typedef {import('./imageSlider.types.js').ImageSliderConfigType} ImageSliderConfigType
 */

import { defineCustomElement, mergeObjects } from '@arpadroid/tools';
import Gallery from '../gallery/gallery.js';
import SliderItem from '../sliderItem/sliderItem.js';

class ImageSlider extends Gallery {
    /** @type {ImageSliderConfigType} */
    _config = this._config;

    getDefaultConfig() {
        /** @type {ImageSliderConfigType} */
        const config = {
            classNames: ['imageSlider', 'gallery'],
            attributeList: ['content-position', 'content-overlay'],
            listSelector: 'image-slider',
            itemTag: 'slider-item',
            tagName: 'image-slider',
            itemComponent: SliderItem,
            contentPosition: 'top',
            contentTheme: 'light',
            controls: [
                'play',
                /** @todo Fix dots component. */
                //'dots',
                'spacer',
                'previous',
                'next'
            ],
            maxPagerNodes: 13
        };
        return mergeObjects(super.getDefaultConfig(), config);
    }

    async handleContent() {
        /**
         * Voiding because items are remounted creating a flicker on screen.
         * These items are handled by the list resource.
         */
        return false;
    }
}

defineCustomElement('image-slider', ImageSlider);

export default ImageSlider;
