import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    BadgeCheck,
    Boxes,
    ClipboardCheck,
    Compass,
    Layers3,
    PackageCheck,
    Palette,
    Send,
    Sparkles,
} from 'lucide-react';
import { usePublicContent } from '@/hooks/use-public-content';

const services = [
    {
        number: '01',
        titleKey: 'services_item_1_title',
        descriptionKey: 'services_item_1_description',
        icon: Compass,
        iconClass: 'bg-[#e6eee8] text-[#1f6e4a]',
    },
    {
        number: '02',
        titleKey: 'services_item_2_title',
        descriptionKey: 'services_item_2_description',
        icon: Boxes,
        iconClass: 'bg-[#f4ece2] text-[#8e4e00]',
    },
    {
        number: '03',
        titleKey: 'services_item_3_title',
        descriptionKey: 'services_item_3_description',
        icon: Layers3,
        iconClass: 'bg-[#e9ece8] text-[#315c40]',
    },
    {
        number: '04',
        titleKey: 'services_item_4_title',
        descriptionKey: 'services_item_4_description',
        icon: ClipboardCheck,
        iconClass: 'bg-[#e6eee8] text-[#1f6e4a]',
    },
    {
        number: '05',
        titleKey: 'services_item_5_title',
        descriptionKey: 'services_item_5_description',
        icon: PackageCheck,
        iconClass: 'bg-[#f4ece2] text-[#8e4e00]',
    },
    {
        number: '06',
        titleKey: 'services_item_6_title',
        descriptionKey: 'services_item_6_description',
        icon: Send,
        iconClass: 'bg-[#e9ece8] text-[#315c40]',
    },
];

const processSteps = [
    {
        number: '01',
        titleKey: 'services_step_1_title',
        descriptionKey: 'services_step_1_description',
        icon: Palette,
    },
    {
        number: '02',
        titleKey: 'services_step_2_title',
        descriptionKey: 'services_step_2_description',
        icon: Sparkles,
    },
    {
        number: '03',
        titleKey: 'services_step_3_title',
        descriptionKey: 'services_step_3_description',
        icon: BadgeCheck,
    },
];

export default function Services() {
    const { text, image } = usePublicContent();

    return (
        <>
            <Head title={text('services_meta_title')}>
                <meta
                    name="description"
                    content={text('services_meta_description')}
                />
            </Head>
            <main className="flex-1 bg-[#f9faf6] text-[#1a1c1b]">
                <section className="overflow-hidden bg-[#023727] text-white">
                    <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:px-8 lg:py-20">
                        <div>
                            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#ffdec0] uppercase">
                                <Sparkles size={16} aria-hidden="true" />
                                {text('services_badge')}
                            </span>
                            <h1 className="mt-4 max-w-2xl font-display text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                                {text('services_hero_title')}
                            </h1>
                            <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:mt-5 sm:text-base">
                                {text('services_hero_description')}
                            </p>
                            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                                <Link
                                    href="/request-a-quote"
                                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#023727] transition hover:bg-[#ffdec0]"
                                >
                                    {text('services_hero_cta_one')}
                                    <ArrowRight size={17} aria-hidden="true" />
                                </Link>
                                <Link
                                    href="/products"
                                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-white/30 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/10"
                                >
                                    {text('services_hero_cta_two')}
                                    <ArrowUpRight
                                        size={16}
                                        aria-hidden="true"
                                    />
                                </Link>
                            </div>
                            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-5 text-xs font-medium text-white/75">
                                <span className="inline-flex items-center gap-2">
                                    <BadgeCheck
                                        size={16}
                                        className="text-[#ffdec0]"
                                        aria-hidden="true"
                                    />
                                    {text('services_assurance_one')}
                                </span>
                                <span className="inline-flex items-center gap-2">
                                    <Layers3
                                        size={16}
                                        className="text-[#ffdec0]"
                                        aria-hidden="true"
                                    />
                                    {text('services_assurance_two')}
                                </span>
                            </div>
                        </div>

                        <div className="relative mx-auto w-full max-w-lg">
                            <div className="absolute -top-8 right-0 size-48 rounded-full border border-white/10 sm:size-64" />
                            <div className="absolute right-8 bottom-4 size-32 rounded-full border border-[#ffdec0]/20 sm:right-12 sm:size-44" />
                            <div className="relative grid aspect-[1.15/1] place-items-center overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#dce9df] via-[#e9e3d4] to-[#b9cbbd] p-5 sm:p-8">
                                <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-2 text-[10px] font-bold tracking-[0.12em] text-[#315c40] uppercase shadow-sm sm:top-6 sm:left-6 sm:text-xs">
                                    <Layers3 size={14} aria-hidden="true" />
                                    {text('services_visual_badge')}
                                </div>
                                <div className="relative z-10 w-[72%] rotate-[-5deg] rounded-xl border border-[#e2ded1] bg-[#faf9f2] p-5 shadow-2xl shadow-[#183b2c]/20 sm:p-7">
                                    <div className="flex items-center justify-between">
                                        <span className="flex size-10 items-center justify-center rounded-full bg-[#e6eee8] text-[#1f6e4a] sm:size-12">
                                            <Compass
                                                size={23}
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <span className="font-mono text-[9px] font-bold tracking-[0.16em] text-[#8e4e00] sm:text-[10px]">
                                            {text(
                                                'services_visual_project_label',
                                            )}
                                        </span>
                                    </div>
                                    <p className="mt-5 font-display text-xl leading-snug font-semibold text-[#173c2e] sm:text-3xl">
                                        {text('services_visual_title')}
                                    </p>
                                    <div className="mt-5 space-y-2">
                                        <span className="block h-2 w-full rounded-full bg-[#dfe5dc]" />
                                        <span className="block h-2 w-4/5 rounded-full bg-[#dfe5dc]" />
                                        <span className="block h-2 w-2/3 rounded-full bg-[#dfe5dc]" />
                                    </div>
                                    <div className="mt-5 flex gap-2">
                                        {[
                                            'bg-[#173c2e]',
                                            'bg-[#c4a878]',
                                            'bg-[#a4b59f]',
                                            'bg-[#d6c9b3]',
                                        ].map((color) => (
                                            <span
                                                key={color}
                                                className={`size-6 rounded-full border border-black/5 sm:size-8 ${color}`}
                                            />
                                        ))}
                                    </div>
                                </div>
                                <div className="absolute right-[8%] bottom-[15%] flex size-16 rotate-[9deg] items-center justify-center rounded-full border-[8px] border-[#f5f0e3] bg-[#9eaa8b] text-[#173c2e] shadow-lg sm:right-[10%] sm:bottom-[17%] sm:size-24 sm:border-[12px]">
                                    <PackageCheck
                                        size={30}
                                        strokeWidth={1.5}
                                        aria-hidden="true"
                                    />
                                </div>
                                <div className="absolute top-[30%] right-[9%] flex h-14 w-11 rotate-[8deg] items-center justify-center rounded-sm border border-white/60 bg-[#d2b58b] text-[#173c2e] shadow-md sm:right-[11%] sm:h-20 sm:w-16">
                                    <ClipboardCheck
                                        size={23}
                                        aria-hidden="true"
                                    />
                                </div>
                                <div className="absolute inset-x-3 bottom-3 flex items-center gap-3 rounded-lg bg-white/95 p-3 text-[#1a1c1b] shadow-lg backdrop-blur sm:inset-x-5 sm:bottom-5 sm:p-4">
                                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e6eee8] text-[#1f6e4a]">
                                        <BadgeCheck
                                            size={20}
                                            aria-hidden="true"
                                        />
                                    </span>
                                    <div>
                                        <p className="text-sm font-bold">
                                            {text('services_visual_card_title')}
                                        </p>
                                        <p className="mt-0.5 text-xs text-[#65716b]">
                                            {text(
                                                'services_visual_description',
                                            )}
                                        </p>
                                    </div>
                                    {image('services_visual_image') && (
                                        <img
                                            src={
                                                image(
                                                    'services_visual_image',
                                                ) ?? ''
                                            }
                                            alt=""
                                            aria-hidden="true"
                                            className="absolute inset-0 z-20 size-full rounded-2xl object-cover"
                                        />
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section>
                    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
                        <div className="max-w-3xl">
                            <p className="text-xs font-bold tracking-[0.16em] text-[#8e4e00] uppercase">
                                {text('services_help_eyebrow')}
                            </p>
                            <h2 className="mt-2 font-display text-2xl leading-tight font-semibold text-[#173c2e] sm:text-3xl lg:text-4xl">
                                {text('services_help_heading')}
                            </h2>
                            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#65716b] sm:text-base sm:leading-7">
                                {text('services_help_description')}
                            </p>
                        </div>

                        <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-8 lg:grid-cols-3">
                            {services.map((service) => {
                                const Icon = service.icon;

                                return (
                                    <article
                                        key={service.number}
                                        className="flex h-full flex-col rounded-xl border border-[#dce5de] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span
                                                className={`flex size-11 items-center justify-center rounded-lg ${service.iconClass}`}
                                            >
                                                <Icon
                                                    size={22}
                                                    aria-hidden="true"
                                                />
                                            </span>
                                            <span className="font-display text-lg font-semibold text-[#b3824b]">
                                                {service.number}
                                            </span>
                                        </div>
                                        <h3 className="mt-5 font-display text-xl font-semibold text-[#1a1c1b]">
                                            {text(service.titleKey)}
                                        </h3>
                                        <p className="mt-2 text-sm leading-6 text-[#65716b]">
                                            {text(service.descriptionKey)}
                                        </p>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <section className="border-y border-[#dce5de] bg-[#f3f4f1]">
                    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
                        <div className="max-w-2xl">
                            <p className="text-xs font-bold tracking-[0.16em] text-[#8e4e00] uppercase">
                                {text('services_process_eyebrow')}
                            </p>
                            <h2 className="mt-2 font-display text-2xl leading-tight font-semibold text-[#173c2e] sm:text-3xl lg:text-4xl">
                                {text('services_process_heading')}
                            </h2>
                        </div>
                        <div className="mt-6 grid gap-3 sm:grid-cols-3 sm:gap-4 lg:mt-8">
                            {processSteps.map((step) => {
                                const Icon = step.icon;

                                return (
                                    <article
                                        key={step.number}
                                        className="rounded-xl border border-[#dce5de] bg-white p-5 shadow-sm sm:p-6"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="flex size-11 items-center justify-center rounded-lg bg-[#e6eee8] text-[#1f6e4a]">
                                                <Icon
                                                    size={22}
                                                    aria-hidden="true"
                                                />
                                            </span>
                                            <span className="font-display text-2xl font-semibold text-[#b3824b]">
                                                {step.number}
                                            </span>
                                        </div>
                                        <h3 className="mt-5 font-display text-xl font-semibold text-[#1a1c1b]">
                                            {text(step.titleKey)}
                                        </h3>
                                        <p className="mt-2 text-sm leading-6 text-[#65716b]">
                                            {text(step.descriptionKey)}
                                        </p>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </section>

                <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
                    <div className="flex flex-col gap-5 rounded-xl bg-[#173c2e] p-5 text-white sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:p-10">
                        <div className="max-w-2xl">
                            <p className="text-xs font-bold tracking-[0.16em] text-[#ffdec0] uppercase">
                                {text('services_cta_eyebrow')}
                            </p>
                            <h2 className="mt-2 font-display text-2xl leading-tight font-semibold sm:text-3xl">
                                {text('services_cta_heading')}
                            </h2>
                            <p className="mt-2 text-sm leading-6 text-white/75">
                                {text('services_cta_description')}
                            </p>
                        </div>
                        <Link
                            href="/request-a-quote"
                            className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#173c2e] transition hover:bg-[#ffdec0] sm:w-auto"
                        >
                            {text('services_cta_button')}
                            <ArrowRight size={17} aria-hidden="true" />
                        </Link>
                    </div>
                </section>
            </main>
        </>
    );
}
