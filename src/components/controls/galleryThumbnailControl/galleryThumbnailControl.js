/**
 * @typedef {import('./galleryThumbnailControl.types.js').GalleryThumbnailControlConfigType} GalleryThumbnailControlConfigType
 * @typedef {import('./galleryThumbnailControl.types.js').ThumbnailsPositionType} ThumbnailsPositionType
 * @typedef {import('../../gallery/gallery.js').GallerySettings} GallerySettings
 * @typedef {import('../../galleryThumbnails/galleryThumbnails.js').default} GalleryThumbnails
 */
import { defineCustomElement, renderNode, mergeObjects } from '@arpadroid/tools';
import GalleryControl from '../../galleryControl/galleryControl.js';

const html = String.raw;
class GalleryThumbnailControl extends GalleryControl {
    /**
     * Returns the default configuration for the gallery control.
     * @returns {GalleryThumbnailControlConfigType} The default configuration.
     */
    getDefaultConfig() {
        this.i18nKey = 'gallery.controls.thumbnails';
        const config = {
            className: 'galleryThumbnailControl',
            icon: 'view_carousel',
            label: this.i18n('lblHideThumbnails'),
            labelHide: this.i18n('lblHideThumbnails'),
            labelPosition: 'bottom',
            thumbnailsPosition: 'left',
            isActive: true
        };
        return mergeObjects(super.getDefaultConfig(), config);
    }

    $initialize() {
        super.$initialize();
        this.isActive = this.getProp('is-active');
        this.initializeGallery();
        this._initializeThumbnails();
    }

    async _initializeThumbnails() {
        if (!this.thumbnails) {
            this.thumbnails = /** @type {GalleryThumbnails} */ (renderNode(await this.renderThumbnails()));
            this.thumbnails && this.gallery?.append(this.thumbnails);
        }
        this.positionThumbnails();
    }

    /**
     * Returns the position of the thumbnails.
     * @returns {Promise<ThumbnailsPositionType>}
     */
    async getThumbnailsPosition() {
        const settingsNode = this.gallery?.getSettingsNode();
        return (
            (typeof settingsNode?.getThumbnailsPosition === 'function' && settingsNode?.getThumbnailsPosition()) ||
            this.gallery?.getProp('thumbnails-position') ||
            this.getProp('thumbnails-position') ||
            'bottom'
        );
    }

    /**
     * Positions the thumbnails.
     * @param {ThumbnailsPositionType} [position]
     */
    async positionThumbnails(position) {
        this.initializeGallery();
        !position && (position = await this.getThumbnailsPosition());
        await this.gallery?.controls?.onNodesReady?.();

        if (this.thumbnails) {
            if (position === 'bottom') {
                this.gallery?.footerNode?.append(this.thumbnails);
            } else if (position === 'top') {
                this.gallery?.headerNode?.prepend(this.thumbnails);
            } else {
                this.gallery?.append(this.thumbnails);
            }
            this.thumbnails.setAttribute('position', position);
        }

        this.signal('positionChange', position);
    }

    async renderThumbnails() {
        this.gallery?.classList.add('gallery--thumbnails');
        const id = `${this.resource?.id}-thumbnails`;
        const position = await this.getThumbnailsPosition();
        return html`<gallery-thumbnails position="${position}" id=${id}></gallery-thumbnails>`;
    }

    _onClick() {
        if (this.isActive) {
            this.gallery?.classList.remove('gallery--thumbnails');
            this.isActive = false;
            this.buttonComponent?.setProp('tooltip', this.i18n('lblShowThumbnails'));
        } else {
            this.gallery?.classList.add('gallery--thumbnails');
            this.buttonComponent?.setProp('tooltip', this.i18n('lblHideThumbnails'));
            this.isActive = true;
        }
    }
}

defineCustomElement('gallery-thumbnail-control', GalleryThumbnailControl);

export default GalleryThumbnailControl;
