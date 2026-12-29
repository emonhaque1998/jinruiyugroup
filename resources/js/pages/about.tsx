import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    BadgeCheck,
    Building2,
    Cog,
    Download,
    Globe2,
    Handshake,
    Layers3,
    Mail,
    MapPin,
    Phone,
} from 'lucide-react';
import { usePublicContent } from '@/hooks/use-public-content';

const companyValues = [
    {
        titleKey: 'about_value_1_title',
        descriptionKey: 'about_value_1_description',
        icon: Handshake,
        iconClass: 'bg-[#e6eee8] text-[#1f6e4a]',
    },
    {
        titleKey: 'about_value_2_title',
        descriptionKey: 'about_value_2_description',
        icon: Cog,
        iconClass: 'bg-[#f4ece2] text-[#8e4e00]',
    },
    {
        titleKey: 'about_value_3_title',
        descriptionKey: 'about_value_3_description',
        icon: Globe2,
        iconClass: 'bg-[#e9ece8] text-[#315c40]',
    },
];

type Props = {
    companyProfileAvailable: boolean;
};

export default function About({ companyProfileAvailable }: Props) {
    const { text, image, companyInfo } = usePublicContent();

    return (
        <>
            <Head title={text('about_meta_title')}>
                <meta
                    name="description"
                    content={text('about_meta_description')}
                />
            </Head>
            <main className="flex-1 bg-[#f9faf6] text-[#1a1c1b]">
                <section id="about-hero">
                    <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-9 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-16">
                        <div className="order-1 flex flex-col lg:order-1">
                            <span className="text-xs font-bold tracking-[0.16em] text-[#8e4e00] uppercase">
                                {text('about_hero_eyebrow')}
                            </span>
                            <h1 className="mt-3 font-display text-3xl leading-tight font-semibold tracking-tight text-balance text-[#173c2e] sm:text-4xl lg:text-5xl">
                                {text('about_hero_title')}
                            </h1>
                            <p className="mt-4 max-w-xl text-sm leading-7 text-[#52615a] sm:mt-5 sm:text-base">
                                {text('about_hero_description')}
                            </p>
                            <div className="mt-6 flex flex-wrap gap-3">
                                <Link
                                    href="/request-a-quote"
                                    className="inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-lg bg-[#023727] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1f4e3d]"
                                >
                                    {text('about_hero_cta_one')}
                                    <ArrowRight size={17} aria-hidden="true" />
                                </Link>
                                {companyProfileAvailable && (
                                    <a
                                        href="/company-profile"
                                        className="inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-lg border border-[#315c40] px-5 py-3 text-sm font-bold text-[#315c40] transition hover:bg-[#e6eee8]"
                                    >
                                        {text('about_hero_cta_two')}
                                        <Download
                                            size={17}
                                            aria-hidden="true"
                                        />
                                    </a>
                                )}
                            </div>
                        </div>

                        <div className="order-2">
                            <div
                                role="img"
                                aria-label={text('about_visual_alt')}
                                className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#dce5de] bg-gradient-to-br from-[#dce9df] via-[#f2eadc] to-[#c9d8cc]"
                            >
                                <div
                                    aria-hidden="true"
                                    className="absolute -top-20 -right-14 size-72 rounded-full border border-[#023727]/10"
                                />
                                <div
                                    aria-hidden="true"
                                    className="absolute -top-8 -right-2 size-48 rounded-full border border-[#023727]/10"
                                />
                                <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-2 text-[10px] font-bold tracking-[0.12em] text-[#315c40] uppercase shadow-sm backdrop-blur sm:top-7 sm:left-7 sm:text-xs">
                                    <Building2 size={14} aria-hidden="true" />
                                    {text('about_visual_location')}
                                </div>

                                <div className="absolute inset-0 flex items-center justify-center pt-8">
                                    <div className="relative -translate-x-5 rotate-[-6deg] rounded-lg border border-[#e2ded1] bg-[#faf9f2] p-4 shadow-xl shadow-[#183b2c]/15 sm:-translate-x-8 sm:p-6">
                                        <span className="flex size-9 items-center justify-center rounded-full bg-[#e6eee8] text-[#1f6e4a] sm:size-11">
                                            <Layers3
                                                size={22}
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <p className="mt-4 font-mono text-[9px] font-semibold tracking-[0.18em] text-[#8e4e00] sm:text-[10px]">
                                            {text('about_visual_eyebrow')}
                                        </p>
                                        <p className="mt-1 font-display text-lg leading-snug font-semibold text-[#173c2e] sm:text-2xl">
                                            {text('about_visual_title')}
                                        </p>
                                        <div className="mt-4 flex gap-2">
                                            <span className="h-2 w-14 rounded-full bg-[#173c2e] sm:w-16" />
                                            <span className="h-2 w-8 rounded-full bg-[#c4a878]" />
                                            <span className="h-2 w-5 rounded-full bg-[#a4b59f]" />
                                        </div>
                                    </div>
                                    <div className="absolute right-[13%] bottom-[19%] flex size-20 rotate-[8deg] items-center justify-center rounded-full border-[9px] border-[#f4efe1] bg-[#8fa187] text-[#173c2e] shadow-lg sm:right-[16%] sm:bottom-[18%] sm:size-28 sm:border-[13px]">
                                        <Globe2
                                            size={34}
                                            strokeWidth={1.5}
                                            aria-hidden="true"
                                        />
                                    </div>
                                    <div className="absolute top-[29%] right-[12%] flex h-16 w-12 rotate-[8deg] items-center justify-center rounded-sm border border-white/60 bg-[#d2b58b] text-[#173c2e] shadow-md sm:right-[12%] sm:h-20 sm:w-16">
                                        <BadgeCheck
                                            size={24}
                                            aria-hidden="true"
                                        />
                                    </div>
                                </div>

                                <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-lg bg-white/95 p-3 shadow-lg backdrop-blur sm:inset-x-5 sm:bottom-5 sm:p-4">
                                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e6eee8] text-[#1f6e4a]">
                                        <Cog size={20} aria-hidden="true" />
                                    </span>
                                    <div>
                                        <p className="text-sm font-bold text-[#1a1c1b]">
                                            {text('about_visual_card_title')}
                                        </p>
                                        <p className="mt-0.5 text-xs text-[#65716b]">
                                            {text(
                                                'about_visual_card_description',
                                            )}
                                        </p>
                                    </div>
                                    {image('about_visual_image') && (
                                        <img
                                            src={
                                                image('about_visual_image') ??
                                                ''
                                            }
                                            alt=""
                                            aria-hidden="true"
                                            className="absolute inset-0 z-20 size-full object-cover"
                                        />
                                    )}
                                    <BadgeCheck
                                        size={20}
                                        className="ml-auto shrink-0 text-[#1f6e4a]"
                                        aria-hidden="true"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="border-y border-[#dce5de] bg-[#f3f4f1]">
                    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
                        <article className="grid gap-6 rounded-xl border border-[#dce5de] bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-10 lg:p-10">
                            <div>
                                <p className="text-xs font-bold tracking-[0.16em] text-[#8e4e00] uppercase">
                                    {text('about_contact_eyebrow')}
                                </p>
                                <h2 className="mt-3 font-display text-2xl font-semibold text-[#173c2e] sm:text-3xl">
                                    {companyInfo.director}
                                </h2>
                                <p className="mt-1 text-sm font-semibold text-[#52615a]">
                                    {companyInfo.directorTitle}
                                </p>
                                <p className="mt-3 max-w-md text-sm leading-6 text-[#65716b]">
                                    {text('about_contact_intro')}
                                </p>
                            </div>
                            <div className="grid gap-4 border-t border-[#e7e8e5] pt-5 text-sm sm:grid-cols-2 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                                <a
                                    href={companyInfo.phoneHref}
                                    className="flex items-start gap-3 font-semibold text-[#315c40] hover:underline"
                                >
                                    <Phone
                                        size={18}
                                        className="mt-0.5 shrink-0"
                                        aria-hidden="true"
                                    />
                                    {companyInfo.phone}
                                </a>
                                <a
                                    href={companyInfo.emailHref}
                                    className="flex items-start gap-3 font-semibold break-all text-[#315c40] hover:underline"
                                >
                                    <Mail
                                        size={18}
                                        className="mt-0.5 shrink-0"
                                        aria-hidden="true"
                                    />
                                    {companyInfo.email}
                                </a>
                                <p className="flex items-start gap-3 leading-6 text-[#52615a] sm:col-span-2">
                                    <MapPin
                                        size={18}
                                        className="mt-0.5 shrink-0 text-[#315c40]"
                                        aria-hidden="true"
                                    />
                                    {companyInfo.address}
                                </p>
                            </div>
                        </article>
                    </div>
                </section>

                <section>
                    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
                        <div className="mb-6 max-w-2xl">
                            <p className="text-xs font-bold tracking-[0.16em] text-[#8e4e00] uppercase">
                                {text('about_work_eyebrow')}
                            </p>
                            <h2 className="mt-2 font-display text-2xl leading-tight font-semibold text-[#173c2e] sm:text-3xl lg:text-4xl">
                                {text('about_work_heading')}
                            </h2>
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                            {companyValues.map((value) => {
                                const Icon = value.icon;

                                return (
                                    <article
                                        key={value.titleKey}
                                        className="flex h-full flex-col rounded-xl border border-[#dce5de] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6"
                                    >
                                        <span
                                            className={`flex size-11 items-center justify-center rounded-lg ${value.iconClass}`}
                                        >
                                            <Icon
                                                size={22}
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <h3 className="mt-4 font-display text-xl font-semibold text-[#1a1c1b]">
                                            {text(value.titleKey)}
                                        </h3>
                                        <p className="mt-2 text-sm leading-6 text-[#65716b]">
                                            {text(value.descriptionKey)}
                                        </p>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}
