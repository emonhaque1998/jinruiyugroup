import type { ImgHTMLAttributes } from 'react';
import { usePublicContent } from '@/hooks/use-public-content';

export default function AppLogoIcon(
    props: ImgHTMLAttributes<HTMLImageElement>,
) {
    const { image } = usePublicContent();

    return (
        <img
            {...props}
            src={image('site_logo') ?? '/storage/logo.svg'}
            alt=""
            aria-hidden="true"
        />
    );
}
