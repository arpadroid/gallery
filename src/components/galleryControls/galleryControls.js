/**
 * @typedef {import('../gallery/gallery.js').default} Gallery
 * @typedef {import('@arpadroid/list-manager').ListControlsConfigType} ListControlsConfigType
 */
import { ListControls } from '@arpadroid/list-manager';
import { defineCustomElement, mergeObjects } from '@arpadroid/tools';
import { getArpaElementMatch } from '@arpadroid/ui';

const html = String.raw;
class GalleryControls extends ListControls {
    async $initializeProperties() {
        await super.$initializeProperties();
        /** @type {Gallery | null} */
        this.list = /** @type {Gallery | null} */ (this.getList());
        this.listResource = this.list?.listResource;
        return true;
    }

    /** @returns {Gallery | null} */
    getList() {
        return /** @type {Gallery | null} */ (
            getArpaElementMatch(this, el => ['ARPA-GALLERY', 'IMAGE-SLIDER'].includes(el.tagName))
        );
    }

    /** @returns {ListControlsConfigType} */
    getDefaultConfig() {
        this.list = this.getList();
        return mergeObjects(super.getDefaultConfig(), {
            className: 'listControls'
        });
    }

    hasItems() {
        return Boolean(this.listResource?.hasItems());
    }

    renderDots() {
        return html`<arpa-node name="dots" tag="gallery-dots" can-render="hasItems()"></arpa-node>`;
    }
}

defineCustomElement('gallery-controls', GalleryControls);

export default GalleryControls;
