import { router, usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function PageLoadingOverlay() {
    const { siteContent } = usePage().props;
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        let timer: ReturnType<typeof setTimeout> | undefined;

        const show = () => {
            if (timer) {
                clearTimeout(timer);
            }
            timer = setTimeout(() => setVisible(true), 120);
        };
        const hide = () => {
            if (timer) {
                clearTimeout(timer);
            }
            setVisible(false);
        };

        const removeStartListener = router.on('start', show);
        const removeFinishListener = router.on('finish', hide);
        const removeCancelListener = router.on('cancel', hide);

        return () => {
            if (timer) {
                clearTimeout(timer);
            }
            removeStartListener();
            removeFinishListener();
            removeCancelListener();
        };
    }, []);

    if (!visible) {
        return null;
    }

    return (
        <div
            className="site-loading-overlay"
            role="status"
            aria-live="polite"
            aria-label="Loading website content"
        >
            <div className="site-loading-content">
                <img
                    src={siteContent.site_logo ?? '/storage/logo.svg'}
                    alt=""
                    aria-hidden="true"
                    className="site-loading-logo"
                />
                <span>Loading...</span>
            </div>
        </div>
    );
}
