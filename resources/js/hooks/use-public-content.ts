import { usePage } from '@inertiajs/react';

export function usePublicContent() {
    const { siteContent } = usePage().props;
    const text = (key: string) => siteContent[key] ?? '';
    const image = (key: string) => siteContent[key] ?? null;

    return {
        text,
        image,
        companyInfo: {
            name: text('brand_name'),
            director: text('contact_director'),
            directorTitle: text('contact_director_title'),
            phone: text('contact_phone'),
            phoneHref: `tel:${text('contact_phone').replace(/\s+/g, '')}`,
            email: text('contact_email'),
            emailHref: `mailto:${text('contact_email')}`,
            address: text('contact_address'),
            location: 'Uttara, Dhaka',
        },
    };
}
