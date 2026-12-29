import { router } from '@inertiajs/react';
import { useEffect } from 'react';
import Swal from 'sweetalert2';
import 'sweetalert2/dist/sweetalert2.css';
import type { FlashToast } from '@/types/ui';

export function useFlashToast(): void {
    useEffect(() => {
        return router.on('flash', (event) => {
            const flash = (event as CustomEvent).detail?.flash;
            const data = flash?.toast as FlashToast | undefined;
            const message =
                data?.message ??
                (typeof flash?.success === 'string'
                    ? flash.success
                    : undefined);

            if (!message) {
                return;
            }

            void Swal.fire({
                toast: true,
                position: 'top-end',
                icon: data?.type ?? 'success',
                text: message,
                showConfirmButton: false,
                timer: 3500,
                timerProgressBar: true,
            });
        });
    }, []);
}
