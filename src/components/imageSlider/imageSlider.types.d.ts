import { GalleryConfigType } from '../gallery/gallery.types';

export type ImageSliderConfigType = GalleryConfigType & {
    contentOverlay?: boolean;
    contentPosition?: 'top' | 'bottom' | 'left' | 'right';
    contentTheme?: 'dark' | 'light';
    contentAlign?: 'start' | 'center' | 'end';
    contentBg?: boolean;
};
