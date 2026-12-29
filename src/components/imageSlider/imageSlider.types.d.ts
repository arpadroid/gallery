import { GalleryConfigType } from '../gallery/gallery.types.js';

export type SlideConfigType = {
    contentOverlay?: boolean;
    contentOverlayBg?: boolean;
    contentPosition?: 'top' | 'bottom' | 'left' | 'right';
    contentAlign?: 'start' | 'center' | 'end';
    contentTheme?: 'dark' | 'medium' | 'light';
    contentWeight?: 'thin' | 'normal' | 'bold';
};

export type ImageSliderConfigType = GalleryConfigType & SlideConfigType;
