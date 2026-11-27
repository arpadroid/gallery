/**
 * @typedef {import('@arpadroid/resources').ListResource} ListResource
 * @typedef {import('@arpadroid/resources').ListFilter} ListFilter
 * @typedef {import('@arpadroid/forms').FormComponent} FormComponent
 * @typedef {import('@arpadroid/forms').Field} Field
 * @typedef {import('../../gallery/gallery').default} Gallery
 * @typedef {import('@arpadroid/forms').SelectCombo} SelectCombo
 * @typedef {import('@arpadroid/forms').NumberField} NumberField
 * @typedef {import('../galleryThumbnailControl/galleryThumbnailControl').default} GalleryThumbnailControl
 * @typedef {import('@arpadroid/navigation').IconMenu} IconMenu
 * @typedef {import('./gallerySettings.types').GallerySettingsConfigType} GallerySettingsConfigType
 * @typedef {import('./gallerySettings.types').GallerySettingsType} GallerySettingsType
 * @typedef {import('../galleryThumbnailControl/galleryThumbnailControl').ThumbnailsPositionType} ThumbnailsPositionType
 * @typedef {import('@arpadroid/ui').Tooltip} Tooltip
 * @typedef {import('@arpadroid/navigation').NavList} NavList
 */
import { mergeObjects, defineCustomElement } from '@arpadroid/tools';
import GalleryControl from '../../galleryControl/galleryControl';

const html = String.raw;
class GallerySettings extends GalleryControl {
    /////////////////////////////
    // #region Initialization
    ////////////////////////////
    getDefaultConfig() {
        this.i18nKey = 'gallery.controls.settings';
        /** @type {GallerySettingsConfigType} */
        const conf = {
            icon: 'settings',
            className: 'gallerySettings',
            lblSettings: '{i18n:lblSettings}',
            lblTop: this.i18nText('lblTop'),
            lblLeft: this.i18nText('lblLeft'),
            lblRight: this.i18nText('lblRight'),
            lblBottom: this.i18nText('lblBottom'),
            lblDefault: this.i18nText('lblDefault'),
            lblOverlay: this.i18nText('lblOverlay'),
            lblLayout: this.i18nText('lblLayout')
        };
        return mergeObjects(super.getDefaultConfig(), conf);
    }

    async $initializeProperties() {
        await super.$initializeProperties();
        /** @type {Gallery | null} */
        this.gallery = this.closest('.arpaList, .gallery');
        /** @type {ListResource} */
        this.galleryResource = this.gallery?.listResource;
        this._initializeSettings();

        return true;
    }

    _initializeSettings() {
        /** @type {GallerySettingsType | undefined} */
        this.settings = {
            playInterval: this.getPlayInterval(),
            layout: this.getLayout(),
            thumbnailsPosition: this.getThumbnailsPosition()
        };
    }

    // #endregion

    /////////////////////////////
    // #region Get
    ////////////////////////////

    /**
     * Returns the thumbnails position.
     * @returns {ThumbnailsPositionType}
     */
    getThumbnailsPosition() {
        return (
            localStorage.getItem('gallery:thumbnails-position') ||
            this.gallery?.getProp('thumbnails-position') ||
            'bottom'
        );
    }

    getPlayInterval() {
        return this.getSavedPlayInterval() || this.gallery?.getProp('play-interval') || 5;
    }

    getSavedPlayInterval() {
        const value = localStorage.getItem('gallery:playInterval');
        return value ? parseInt(value, 10) : null;
    }

    getLayout() {
        return localStorage.getItem('gallery:layout') || this.gallery?.getProp('layout') || 'default';
    }

    // #endregion

    /////////////////////////////
    // #region API
    ////////////////////////////

    /**
     * Updates the thumbnails position.
     * @param {ThumbnailsPositionType} value
     */
    updateThumbnailsPosition(value) {
        localStorage.setItem('gallery:thumbnails-position', value);
        /** @type {GalleryThumbnailControl | undefined | null} */
        const thumbControl = this.gallery?.querySelector('gallery-thumbnail-control');
        thumbControl?.positionThumbnails(value);
    }

    /**
     * Updates the play interval.
     * @param {number} value
     */
    updatePlayInterval(value) {
        localStorage.setItem('gallery:playInterval', String(value));
        // this.gallery.isPlaying && this.gallery.play(false);
    }

    /**
     * Updates the layout.
     * @param {string} value
     */
    updateLayout(value) {
        localStorage.setItem('gallery:layout', value);
        this.gallery?.setAttribute('layout', value);
        this.gallery?.nodes.controls.setAttribute('layout', value);
    }

    // #endregion

    /////////////////////////////
    // #region Rendering
    ////////////////////////////

    $renderTemplate() {
        const { playInterval, thumbnailsPosition, layout } = this.settings || {};
        return html`
            <arpa-node
                tag="icon-menu"
                name="menu"
                variant="compact"
                menu-position="bottom-right"
                nav-class="gallerySettings__nav"
                icon="{icon}"
                label="{label}"
                tooltip="{btnLabel}"
            >
                <arpa-zone name="tooltip">{lblSettings}</arpa-zone>
                <arpa-zone name="nav">
                    <div class="gallerySettings__content">
                        <arpa-node
                            tag="arpa-form"
                            name="form"
                            variant="compact"
                            id="${this.gallery?.getProp('id') || 'gallery'}-filters-form"
                            has-submit="false"
                            $on-submit="{onSubmit}"
                        >
                            <group-field
                                open
                                is-collapsible
                                id="general"
                                icon="settings"
                                label="${this.i18nText('lblGeneral')}"
                            >
                                <number-field
                                    class="gallerySettings__playInterval"
                                    id="playInterval"
                                    value="${playInterval}"
                                    min="1"
                                    max="60"
                                    $on-change="{updatePlayInterval}"
                                >
                                    <arpa-zone name="label">${this.i18n('lblPlayInterval')}</arpa-zone>
                                </number-field>
                            </group-field>
                            <group-field
                                open
                                is-collapsible
                                id="layout-group"
                                icon="settings"
                                label="${this.i18nText('lblLayout')}"
                            >
                                <select-combo
                                    class="gallerySettings__layout"
                                    id="layout"
                                    value="${layout}"
                                    label="{lblLayout}"
                                    $on-change="{updateLayout}"
                                >
                                    <select-option value="default" label="{lblDefault}"></select-option>
                                    <select-option value="overlay" label="{lblOverlay}"></select-option>
                                </select-combo>

                                <select-combo
                                    class="gallerySettings__thumbnailsPosition"
                                    id="thumbnailsPosition"
                                    value="${thumbnailsPosition}"
                                    label="{i18n:lblThumbnailsPosition}"
                                    $on-change="{updateThumbnailsPosition}"
                                >
                                    <select-option value="top" label="{lblTop}"></select-option>
                                    <select-option value="bottom" label="{lblBottom}"></select-option>
                                    <select-option value="left" label="{lblLeft}"></select-option>
                                    <select-option value="right" label="{lblRight}"></select-option>
                                </select-combo>
                            </group-field>
                        </arpa-node>
                    </div>
                </arpa-zone>
            </arpa-node>
        `;
    }

    // #endregion

    /////////////////////////////
    // #region Initialize Nodes
    ////////////////////////////

    async $initializeNodes() {
        await super.$initializeNodes();
        this.tooltip = /** @type {Tooltip | null} */ (this.menuNode?.nodes?.tooltip);
        this.setTooltipPosition('top-right');
        this.menuNode = /** @type {IconMenu} */ (this.nodes.menu);
        this.menuNode.setAttribute('variant', 'compact');
        this.menuNode.button?.setAttribute('aria-label', this.i18nText('lblSettings'));
        this.nav = /** @type {NavList} */ (this.menuNode?.nodes.nav);
        await this.nav?.waitForNodes(this.nodes, { onRendered: true });
        this.form = /** @type {FormComponent | null} */ (this.nav?.nodes.form);
        return true;
    }

    async _initializeIconMenu() {}

    // #endregion

    /////////////////////////////
    // #region Lifecycle
    ////////////////////////////

    /**
     * Handles the form submit event.
     * @type {import('@arpadroid/forms').FormSubmitType} payload - The form payload.
     */
    onSubmit(_payload) {
        return false;
    }

    // #endregion
}

defineCustomElement('gallery-settings', GallerySettings);

export default GallerySettings;
