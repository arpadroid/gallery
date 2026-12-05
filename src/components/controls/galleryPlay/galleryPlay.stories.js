/**
 * @typedef {import('@arpadroid/lists').List} List
 * @typedef {import('../../gallery/gallery.types').GalleryConfigType } GalleryConfigType
 * @typedef {import('@arpadroid/resources').ListResource} ListResource
 * @typedef {import('@storybook/web-components-vite').Meta<GalleryConfigType>} Meta
 * @typedef {import('@storybook/web-components-vite').StoryObj<GalleryConfigType>} Story
 */
import { playSetup } from '../../gallery/gallery.stories.util';
import { expect, waitFor, userEvent } from 'storybook/test';
import { $attr } from '@arpadroid/tools';

const html = String.raw;
/** @type {Meta} */
const GalleryPlayStory = {
    parameters: {
        layout: 'flexColumn'
    },
    args: {
        controls: 'play,previous,next',
        id: 'gallery-play-render'
    },
    title: 'Gallery/Controls/Play Prev Next',
    render: args => {
        console.log('hi');
        return html` <arpa-gallery ${$attr(args)}></arpa-gallery> `;
    },
    play: async ({ canvasElement }) => {
        await playSetup(canvasElement);
    }
};

/** @type {Story} */
export const Render = {};

/** @type {Story} */
export const Test = {
    args: {
        id: 'gallery-play-test'
    },

    play: async ({ canvasElement, step }) => {
        const { canvas, galleryNode } = await playSetup(canvasElement);

        await waitFor(() => {
            expect(canvasElement.querySelector('.galleryControl')).toBeInTheDocument();
            canvas.getByRole('button', { name: 'Play' });
        });
        const playControl = await waitFor(() => canvas.getByRole('button', { name: 'Play' }));

        await step('Renders the play control', async () => {
            expect(playControl).toBeInTheDocument();
        });

        await step('Clicks the play control and verifies state', async () => {
            const playControl = await waitFor(() => canvas.getByRole('button', { name: 'Play' }));
            await waitFor(() => {
                expect(canvas.getByRole('heading', { level: 2, name: 'Phidias' })).toBeInTheDocument();
            });
            await userEvent.click(playControl, { delay: 100 });
            await waitFor(() => expect(playControl).toHaveTextContent('Pause'));
            expect(playControl.querySelector('arpa-icon')).toHaveTextContent('pause');
            await waitFor(() => {
                expect(canvas.getByText('Leonardo da Vinci')).toBeVisible();
            });
        });

        await step('Pauses playback and verifies state', async () => {
            const playControl = await waitFor(() => canvas.getByRole('button', { name: 'Play' }));

            await userEvent.click(playControl, { delay: 200 });
            await waitFor(() => expect(playControl).toHaveTextContent('Play'));
            expect(playControl.querySelector('arpa-icon')).toHaveTextContent('play_arrow');
        });

        await galleryNode.setPage(1);

        const prevControl = await waitFor(() => canvas.getByRole('button', { name: 'Previous' }));

        await step('Renders the previous button', async () => {
            expect(prevControl).toBeInTheDocument();
        });

        await step('Focuses on the button and verifies tooltip content', async () => {
            prevControl.focus();
            await waitFor(() => {
                expect(canvas.getByText('Previous')).toBeVisible();
            });
        });

        await step('Clicks the previous button and verifies state', async () => {
            await userEvent.click(prevControl, { delay: 100 });
            await waitFor(() => {
                expect(canvas.getByRole('heading', { level: 2, name: 'Henri Rousseau' })).toBeInTheDocument();
            });
        });

        await galleryNode.setPage(1);

        const nextControl = await waitFor(() => canvas.getByRole('button', { name: 'Next' }));

        await step('Renders the next button', async () => {
            expect(nextControl).toBeInTheDocument();
        });

        await step('Focuses on the button and verifies tooltip content', async () => {
            nextControl.focus();
            await waitFor(() => {
                expect(canvas.getByText('Next')).toBeVisible();
            });
        });

        await step('Clicks the next button and verifies state', async () => {
            await userEvent.click(nextControl, { delay: 100 });
            await waitFor(() => {
                expect(canvas.getByRole('heading', { level: 2, name: 'Leonardo da Vinci' })).toBeInTheDocument();
            });
        });
    }
};

export default GalleryPlayStory;
