import { GalleryControlConfigType } from "../../galleryControl/galleryControl.types.js";

export type GalleryThumbnailControlConfigType = GalleryControlConfigType & {
    labelHide?: string;
    labelPosition?: ThumbnailsPositionType;
    thumbnailsPosition?: ThumbnailsPositionType;
    isActive?: boolean;
}

export type ThumbnailsPositionType = 'top' | 'bottom' | 'left' | 'right';