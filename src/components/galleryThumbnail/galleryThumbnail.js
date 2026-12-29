/**
 * @typedef {import('@arpadroid/resources').ListResource} ListResource
 * @typedef {import('./galleryThumbnail.types.js').GalleryThumbnailConfigType} GalleryThumbnailConfigType
 * @typedef {import('../galleryThumbnails/galleryThumbnails.js').default} GalleryThumbnails
 * @typedef {import('../gallery/gallery.js').default} Gallery
 * @typedef {import('../galleryItem/galleryItem.js').default} GalleryItem
 */

import { ListItem } from '@arpadroid/lists';
import { defineCustomElement, mergeObjects } from '@arpadroid/tools';
import { getArpaElementMatch } from '@arpadroid/ui';

const html = String.raw;
class GalleryThumbnail extends ListItem {
    $preInitialize() {
        super.$preInitialize();

        this.gallery = /** @type {Gallery | null} */ (
            getArpaElementMatch(this, el => el.classList.contains('gallery'))
        );
        /** @type {ListResource | undefined} */
        this.galleryResource = this.gallery?.listResource;
        this.resourceItem = this.getGalleryItem();
        /** @type {GalleryItem | undefined} */
        this.itemNode = /** @type {GalleryItem | undefined} */ (this.resourceItem?.node);
        this.itemThumbnail = this.getItemThumbnail();
        this.itemThumbnail && this.setAttribute('image', this.itemThumbnail);
    }

    /**
     * Returns the default config.
     * @returns {GalleryThumbnailConfigType}
     */
    getDefaultConfig() {
        this.bind('_onClick');
        /** @type {GalleryThumbnailConfigType} */
        const config = {
            className: 'galleryThumbnail',
            lazyLoadImage: false,
            hasTitle: false,
            image: this.itemThumbnail,
            action: this._onClick
        };
        return mergeObjects(super.getDefaultConfig(), config);
    }

    getItemThumbnail() {
        return this.itemNode?.getProp('thumbnail') || this.itemNode?.getProp('image');
    }

    hasTitle() {
        return this.hasProp('has-title');
    }

    /**
     * Returns the template for the list item.
     * @returns {string}
     */
    $renderTemplate() {
        return html`
            <arpa-node {wrapperAttr()}>{image}</arpa-node>
            {rhs}
        `;
    }

    getGalleryItem() {
        const itemId = this.getProp('item-id');
        return this.galleryResource?.getItem(itemId);
    }

    getImageAttributes() {
        const attr = super.getImageAttributes();
        attr.hasThumbnail = 'false';
        attr.lazyLoaderBatchSize = 2;
        attr.hasPreloader = 'false';
        return attr;
    }

    _onClick() {
        this.getGalleryItem();
        this.gallery?.pause();
        const index = this.resourceItem ? (this.galleryResource?.getItemIndex(this.resourceItem) || 0) + 1 : 0;
        this.galleryResource?.goToPage(index);
    }
}

defineCustomElement('gallery-thumbnail', GalleryThumbnail);

export default GalleryThumbnail;
