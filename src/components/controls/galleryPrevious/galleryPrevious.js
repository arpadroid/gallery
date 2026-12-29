import { defineCustomElement, mergeObjects } from '@arpadroid/tools';
import GalleryControl from '../../galleryControl/galleryControl.js';

class GalleryPrevious extends GalleryControl {
    getDefaultConfig() {
        this.i18nKey = 'gallery.controls.previous';
        return mergeObjects(super.getDefaultConfig(), {
            className: 'galleryPrevious',
            icon: 'skip_previous',
            label: this.i18n('lblPrevious')
        });
    }

    _onClick() {
        this.gallery?.pause();
        this.resource?.previousPage();
    }
}

defineCustomElement('gallery-previous', GalleryPrevious);

export default GalleryPrevious;
