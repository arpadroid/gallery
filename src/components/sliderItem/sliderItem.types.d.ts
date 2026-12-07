import { GalleryItemConfigType } from '../galleryItem/galleryItem.types';

export type SliderItemContentPositionType = 'top' | 'bottom' | 'left' | 'right';

export type SliderItemConfigType = GalleryItemConfigType & {
    contentOverlay?: boolean | 'false';
    contentPosition?: SliderItemContentPositionType;
    contentTheme?: 'dark' | 'light';
    contentAlign?: 'start' | 'center' | 'end';
    contentBg?: boolean | 'string';
};
