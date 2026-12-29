import { Head, Link } from '@inertiajs/react';
import { ArrowRight, BadgeCheck, Leaf, ShieldCheck } from 'lucide-react';
import { usePublicContent } from '@/hooks/use-public-content';

const sustainabilityPillars = [
    {
        eyebrowKey: 'sustainability_pillar_1_eyebrow',
        titleKey: 'sustainability_pillar_1_title',
        descriptionKey: 'sustainability_pillar_1_description',
        icon: Leaf,
        iconClass: 'bg-[#e6eee8] text-[#1f6e4a]',
    },
    {
        eyebrowKey: 'sustainability_pillar_2_eyebrow',
        titleKey: 'sustainability_pillar_2_title',
        descriptionKey: 'sustainability_pillar_2_description',
        icon: BadgeCheck,
        iconClass: 'bg-[#f4ece2] text-[#8e4e00]',
    },
    {
        eyebrowKey: 'sustainability_pillar_3_eyebrow',
        titleKey: 'sustainability_pillar_3_title',
        descriptionKey: 'sustainability_pillar_3_description',
        icon: ShieldCheck,
        iconClass: 'bg-[#e9ece8] text-[#315c40]',
    },
];

export default function Sustainability() {
    const { text, image } = usePublicContent();

    return (
        <>
            <Head title={text('sustainability_meta_title')}>
                <meta
                    name="description"
                    content={text('sustainability_meta_description')}
                />
            </Head>
            <main className="flex-1">
                <section
                    id="eco-hero"
                    className="overflow-hidden bg-[#023727] text-white"
                >
                    <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-2 lg:gap-14 lg:px-8 lg:py-16">
                        <div className="order-2 flex flex-col lg:order-1">
                            <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#ffdec0] uppercase">
                                <Leaf size={16} aria-hidden="true" />
                                {text('nav_sustainability')}
                            </span>
                            <h1 className="mt-4 font-display text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
                                {text('sustainability_hero_title')}
                            </h1>
                            <p className="mt-4 max-w-xl text-sm leading-7 text-white/80 sm:mt-5 sm:text-base">
                                {text('sustainability_hero_description')}
                            </p>
                            <Link
                                href="/request-a-quote"
                                className="mt-6 inline-flex min-h-12 w-fit items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#023727] transition hover:bg-[#ffdec0]"
                            >
                                {text('sustainability_hero_cta')}
                                <ArrowRight size={17} aria-hidden="true" />
                            </Link>
                        </div>

                        <div className="order-1 lg:order-2">
                            <div className="relative">
                                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/15 bg-[#e8e4d7] shadow-xl shadow-black/15">
                                    <img
                                        src={
                                            image(
                                                'sustainability_main_image',
                                            ) ?? ''
                                        }
                                        alt={text('sustainability_main_alt')}
                                        className="absolute inset-0 size-full object-cover"
                                    />
                                    <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-2 text-[10px] font-bold tracking-[0.12em] text-[#315c40] uppercase shadow-sm backdrop-blur sm:top-6 sm:left-6 sm:text-xs">
                                        <Leaf size={14} aria-hidden="true" />
                                        {text('sustainability_image_badge')}
                                    </div>
                                    <div className="absolute right-3 bottom-3 left-20 flex items-center gap-3 rounded-lg bg-white/95 p-3 text-[#1a1c1b] shadow-lg backdrop-blur sm:right-5 sm:bottom-5 sm:left-24 sm:p-4">
                                        <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#e6eee8] text-[#1f6e4a]">
                                            <Leaf
                                                size={20}
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="text-sm font-bold">
                                                {text(
                                                    'sustainability_image_title',
                                                )}
                                            </p>
                                            <p className="mt-0.5 text-xs text-[#65716b]">
                                                {text(
                                                    'sustainability_image_caption',
                                                )}
                                            </p>
                                        </div>
                                        <ArrowRight
                                            size={20}
                                            className="ml-auto shrink-0 text-[#1f6e4a]"
                                            aria-hidden="true"
                                        />
                                    </div>
                                </div>
                                <img
                                    src={
                                        image('sustainability_detail_image') ??
                                        ''
                                    }
                                    alt=""
                                    aria-hidden="true"
                                    className="absolute -bottom-6 -left-5 z-10 hidden size-28 rounded-full border-4 border-[#f4f0e5] object-cover shadow-lg sm:block"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-[#f9faf6]">
                    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
                        <div className="max-w-3xl">
                            <p className="text-xs font-bold tracking-[0.16em] text-[#8e4e00] uppercase">
                                {text('sustainability_info_eyebrow')}
                            </p>
                            <h2 className="mt-2 font-display text-2xl leading-tight font-semibold text-[#1a1c1b] sm:text-3xl lg:text-4xl">
                                {text('sustainability_info_heading')}
                            </h2>
                            <p className="mt-3 max-w-2xl text-sm leading-6 text-[#65716b] sm:text-base sm:leading-7">
                                {text('sustainability_info_description')}
                            </p>
                        </div>

                        <div className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-4 lg:mt-8 lg:grid-cols-3">
                            {sustainabilityPillars.map((pillar) => {
                                const Icon = pillar.icon;

                                return (
                                    <article
                                        key={pillar.titleKey}
                                        className="flex h-full flex-col rounded-xl border border-[#dce5de] bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md sm:p-6"
                                    >
                                        <span
                                            className={`flex size-11 items-center justify-center rounded-lg ${pillar.iconClass}`}
                                        >
                                            <Icon
                                                size={22}
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <p className="mt-5 font-mono text-[11px] font-semibold tracking-wide text-[#023727]">
                                            {text(pillar.eyebrowKey)}
                                        </p>
                                        <h3 className="mt-2 font-display text-xl font-semibold text-[#1a1c1b]">
                                            {text(pillar.titleKey)}
                                        </h3>
                                        <p className="mt-2 text-sm leading-6 text-[#65716b]">
                                            {text(pillar.descriptionKey)}
                                        </p>
                                    </article>
                                );
                            })}
                        </div>

                        <div className="mt-6 flex flex-col gap-5 rounded-xl border border-[#dce5de] bg-[#f3f4f1] p-5 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:p-7">
                            <div className="max-w-2xl">
                                <h2 className="font-display text-xl leading-snug font-semibold text-[#1a1c1b] sm:text-2xl">
                                    {text('sustainability_cta_heading')}
                                </h2>
                                <p className="mt-2 text-sm leading-6 text-[#65716b]">
                                    {text('sustainability_cta_description')}
                                </p>
                            </div>
                            <Link
                                href="/request-a-quote"
                                className="inline-flex min-h-12 w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-[#023727] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1f4e3d] sm:w-auto"
                            >
                                {text('sustainability_cta_button')}
                                <Leaf size={17} aria-hidden="true" />
                            </Link>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}
