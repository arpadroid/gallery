import { ArpaElementConfigType } from '@arpadroid/ui';

export type GallerySettingsConfigType = ArpaElementConfigType & {
    icon?: string;
    btnLabel?: string;
    label?: string;
    lblSettings?: string;
    lblOverlay?: string;
    lblDefault?: string;
    lblTop?: string;
    lblLeft?: string;
    lblRight?: string;
    lblBottom?: string;
    lblLayout?: string;
};

export type GallerySettingsType = {
    playInterval?: number;
    layout?: 'default' | 'overlay';
    thumbnailsPosition?: 'top' | 'bottom' | 'left' | 'right';
};
