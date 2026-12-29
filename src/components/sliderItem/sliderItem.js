/**
 * @typedef {import('./sliderItem.types.js').SliderItemConfigType} SliderItemConfigType
 */
import { mergeObjects, defineCustomElement } from '@arpadroid/tools';
import GalleryItem from '../galleryItem/galleryItem.js';
const html = String.raw;
class SliderItem extends GalleryItem {
    /** @type {SliderItemConfigType} */
    _config = this._config;

    /**
     * Returns the default configuration for the list item.
     * @returns {SliderItemConfigType} The default configuration.
     */
    getDefaultConfig() {
        /** @type {SliderItemConfigType} */
        const config = {
            truncateCaption: '0',
            listSelector: 'image-slider',
            classNames: ['galleryItem', 'listItem', 'sliderItem', 'listItem--full'],
            defaultImageSize: 'full_screen',
            imageSize: 'full_screen',
            contentOverlay: false
        };
        return mergeObjects(super.getDefaultConfig(), config);
    }

    async $preRender() {
        await super.$preRender();
        this.handlePropsWithFallback(['contentPosition', 'contentTheme', 'contentAlign', 'contentWeight'], this.list);
        this.handleHasPropsWithFallback(['contentOverlay', 'contentOverlayBg'], this.list);

        return true;
    }

    /**
     * Returns the template for the list item.
     * @returns {string}
     */
    $renderTemplate() {
        return html`<arpa-node {wrapperAttr()}>
            {image}
            <div class="sliderItem__body">
                <div class="sliderItem__body__content">
                    <arpa-node name="titleWrapper" href="{titleLink}" tag="{getTitleTag()}">
                        {titleIcon}{title}
                    </arpa-node>
                    <arpa-node name="content" class-name="sliderItem__content" is-content>
                        {caption}{content}
                    </arpa-node>
                </div>
            </div>
        </arpa-node>`;
    }
}

defineCustomElement('slider-item', SliderItem);

export default SliderItem;
