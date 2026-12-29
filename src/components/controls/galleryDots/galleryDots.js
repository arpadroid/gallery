/**
 * @typedef {import('@arpadroid/ui').Pager} Pager
 * @typedef {import('@arpadroid/ui').Image} Image
 * @typedef {import('../../galleryThumbnail/galleryThumbnail.js').default} GalleryThumbnail
 * @typedef {import('@arpadroid/resources').ListResourceItemType} ListResourceItemType
 */
import { attrString, defineCustomElement, $attr } from '@arpadroid/tools';
import GalleryControl from '../../galleryControl/galleryControl.js';
import { Tooltip } from '@arpadroid/ui';

const html = String.raw;
class GalleryDots extends GalleryControl {
    /** @type {Tooltip | null} */
    tooltip = this.tooltip || null;

    //////////////////////////////
    // #region Initialization
    //////////////////////////////
    prevItemNumber = 0;

    /** @type {ListResourceItemType | undefined} */
    thumbnailPayload = undefined;

    /**
     * Returns the default configuration for the gallery dots.
     * @returns {import('./galleryDots.types.js').GalleryDotsConfigType}
     */
    getDefaultConfig() {
        this.i18nKey = 'gallery.galleryDots';
        this.bind('onTargetUpdate', '_onThumbnailLoaded', '_onThumbnailError', 'onSlideChange');
        return {
            className: 'galleryDots',
            ariaLabel: undefined,
            hasTooltip: false
        };
    }

    $initialize() {
        super.$initialize();
        this.pageFilter = this.resource?.getFilter('page');
        this.pageFilter?.on('change', this.onSlideChange);
    }

    ////////////////////
    // #region Get
    ////////////////////

    /**
     * Returns the title for the thumbnail.
     * @param {import('@arpadroid/resources').ListResourceItemType} payload - The payload containing the item data.
     * @returns {string}
     */
    getThumbTitle(payload) {
        return (payload?.title && payload.title) || '';
    }

    /**
     * Returns the page number from a dot node.
     * @param {HTMLElement | null} node
     * @returns {string | null | undefined}
     */
    resolvePage(node) {
        let page = node?.getAttribute('data-page');
        if (!page && node) {
            node = node?.closest('gallery-dot');
            page = node && node?.getAttribute('page');
        }
        return page;
    }

    /**
     * Returns an item payload given a dot node.
     * @param {number} page
     * @returns {import('@arpadroid/resources').ListResourceItemType | undefined}
     */
    getItemPayloadByPage(page) {
        return this.gallery?.listResource?.getItems()[page - 1];
    }

    // #endregion Get

    ///////////////////
    // #region Render
    ///////////////////

    $renderTemplate() {
        const totalPages = Number(this.resource?.getTotalPages());
        const currentPage = Number(this.resource?.getCurrentPage());
        let items = '';
        for (let i = 1; i <= totalPages; i++) {
            items += html`<button
                class="galleryDots__dot"
                data-page="${i}"
                aria-label="Slide ${i}"
                on-click="{onDotClick}"
                ${$attr({ isSelected: i === currentPage })}
            ></button>`;
        }
        return html`${items}`;
    }

    async $initializeNodes() {
        await super.$initializeNodes();
        this._initializeTooltip();
        return true;
    }

    // #endregion Render

    ////////////////////
    // #region Lifecycle
    ////////////////////

    /** @param {MouseEvent} event */
    onDotClick(event) {
        const button = /** @type {HTMLButtonElement} */ (event.target);
        const page = Number(button?.dataset?.page);
        if (page) {
            this.resource?.goToPage(page);
        }
    }

    /** @param {number} page */
    onSlideChange(page) {
        this.querySelectorAll('[is-selected]').forEach(el => el.removeAttribute('is-selected'));
        this.querySelector(`[data-page="${page}"]`)?.setAttribute('is-selected', '');
    }

    // #endregion Lifecycle

    ///////////////////////////////
    // #region Thumbnail Tooltip
    //////////////////////////////

    async _initializeTooltip() {
        if (!this.hasProp('hasTooltip')) return;
        if (this.tooltip) {
            this.tooltip.setHandler(this);
            return;
        }
        this.tooltip = new Tooltip({
            content: 'Thumbnails tooltip',
            classNames: ['galleryDots__tooltip'],
            handler: this,
            position: 'cursor',
            hasCursorPosition: true,
            onMouseTargetUpdate: this.onTargetUpdate
        });
        this.gallery?.appendChild(this.tooltip);
    }

    /**
     * Creates a thumbnail for the tooltip.
     * @param {ListResourceItemType | undefined} payload - The payload containing the item data.
     * @returns {void}
     * @throws {Error} If the payload is invalid.
     */
    createThumbnail(payload = this.thumbnailPayload) {
        if (!payload?.id) {
            throw new Error('Payload is required to create a thumbnail');
        }
        this.tooltip?.setContent(
            html`<gallery-thumbnail
                ${attrString({
                    imagePosition: payload?.imagePosition,
                    itemId: payload?.id,
                    title: this.getThumbTitle(payload),
                    hasTitle: true,
                    hasImageThumbnail: false,
                    image: payload?.image,
                    imageSize: 'small'
                })}
            ></gallery-thumbnail>`
        );
    }

    /**
     * Handles the target update event for the tooltip.
     * @param {HTMLElement} target - The target element.
     * @returns {void}
     */
    onTargetUpdate(target) {
        const page = this.resolvePage(target);
        if (!page) return;
        const payload = this.getItemPayloadByPage(Number(page));
        const itemNumber = Number(target.getAttribute('data-page'));
        if (!payload?.id || itemNumber === 0) {
            return;
        }
        this.prevItemNumber = itemNumber;
        /** @type {GalleryThumbnail | undefined | null} */
        this.thumbnail = this.tooltip?.querySelector('gallery-thumbnail');
        this.thumbnailPayload = payload;
        if (!this.thumbnail) {
            this.createThumbnail();
        } else {
            this.updateThumbnail();
        }
    }

    thumbnailLoadStartTime = 0;
    /** @type {ReturnType<typeof setTimeout> | null} */
    thumbnailTimeout = null;

    /**
     * @param {ListResourceItemType | undefined} payload - The payload containing the new content.
     * @returns {void}
     * @throws {Error} If the payload is invalid.
     */
    updateThumbnail(payload = this.thumbnailPayload) {
        if (!payload?.id) {
            throw new Error('Payload is required to update a thumbnail');
        }
        if (this.thumbnail?.image?.image?.src === payload.image) {
            return;
        }
        /** @type {Image | undefined | null} */
        const imageComponent = this.thumbnail?.image;
        if (!imageComponent) return;
        this.thumbnailLoadStartTime = performance.now();
        imageComponent.style.opacity = '0';

        const image = payload?.image;

        const title = payload && this.getThumbTitle(payload);
        title && this.thumbnail?.setProp('title', title);
        if (this.thumbnailTimeout) {
            clearTimeout(this.thumbnailTimeout);
            this.thumbnailTimeout = null;
        }

        this.thumbnailTimeout = setTimeout(() => {
            imageComponent?.on('load', this._onThumbnailLoaded);
            imageComponent?.on('error', this._onThumbnailError);
            const errThumb = this.i18nText('errLoadThumbnail');
            imageComponent?.addConfig({ errLoad: errThumb });
            image && this.thumbnail?.setImage(image);
        }, 200);
    }

    /**
     * Called when the thumbnail fails to load.
     * @param {Event} event
     * @param {ListResourceItemType | undefined} _payload - The payload containing the item data.
     */
    _onThumbnailError(event, _payload = this.thumbnailPayload) {
        const imageComponent = this.thumbnail?.image;
        if (!imageComponent) return;
        imageComponent.style.opacity = '1';
    }

    /**
     * Called when the thumbnail loads successfully.
     * @param {{ image?: HTMLImageElement, event?: Event, message?: string}} _payload
     * @param {ListResourceItemType | undefined} _thumbPayload - The payload containing the thumbnail data.
     */
    _onThumbnailLoaded(_payload = {}, _thumbPayload = this.thumbnailPayload) {
        if (this.thumbnail?.image) {
            this.thumbnail.image.style.opacity = '0';
        }
        requestAnimationFrame(() => {
            const imageComponent = this.thumbnail?.image;
            if (!imageComponent) return;
            imageComponent.style.opacity = '1';
        });
    }

    // #endregion Thumbnail Tooltip
}

export default GalleryDots;

defineCustomElement('gallery-dots', GalleryDots);
