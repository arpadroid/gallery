import { GalleryControlConfigType } from '../../galleryControl/galleryControl.types.js';

export type GalleryToggleCaptionsConfigType = GalleryControlConfigType & {
    iconOff?: string;
    labelOff?: string;
    toggleClass?: string;
    enabled?: boolean;
};
