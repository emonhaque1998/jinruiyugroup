import { Head, Link } from '@inertiajs/react';
import {
    ArrowRight,
    ArrowUpRight,
    BadgeCheck,
    Globe2,
    Leaf,
    Mail,
    MapPin,
    PackageCheck,
    Phone,
    ShieldCheck,
    Sparkles,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { usePublicContent } from '@/hooks/use-public-content';

type Category = {
    id: number;
    name: string;
    products_count: number;
    image_url: string | null;
    url: string;
};

type Props = {
    categories: Category[];
};

const categoryDescriptions: Record<string, string> = {
    Jeans: 'Buttons, rivets, labels and patches for denim garments.',
    Fashions: 'Buttons, labels and decorative trims for fashion styles.',
    Casual: 'Drawcords, buttons and woven labels for casualwear.',
    'Outerwear & Sports': 'Zippers, cord locks, pullers and functional trims.',
    Lingeries: 'Elastics, rings and adjusters for lingerie garments.',
    Uniforms: 'Buttons, badges and tapes for uniform programs.',
    'Baby & Kids': 'Trims and fastenings for children’s garments.',
};

const imageClass =
    'h-full w-full object-cover transition-transform duration-700 group-hover:scale-105';

export default function Welcome({ categories }: Props) {
    const { text, image, companyInfo } = usePublicContent();

    function handleContactClick(event: React.MouseEvent<HTMLAnchorElement>) {
        event.preventDefault();
        document
            .getElementById('contact')
            ?.scrollIntoView({ behavior: 'smooth' });
    }

    function handleInquiry(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const values = new FormData(event.currentTarget);
        const nameValue = values.get('name');
        const emailValue = values.get('email');
        const messageValue = values.get('message');
        const name = typeof nameValue === 'string' ? nameValue : '';
        const email = typeof emailValue === 'string' ? emailValue : '';
        const message = typeof messageValue === 'string' ? messageValue : '';
        const subject = encodeURIComponent(`Website inquiry from ${name}`);
        const body = encodeURIComponent(
            `Name / Company: ${name}\nEmail: ${email}\n\n${message}`,
        );

        window.location.href = `${companyInfo.emailHref}?subject=${subject}&body=${body}`;
    }

    return (
        <>
            <Head title={text('home_meta_title')}>
                <meta
                    name="description"
                    content={text('home_meta_description')}
                />
            </Head>
            <main>
                <section className="relative overflow-hidden">
                    <div className="pointer-events-none absolute -top-32 -right-36 h-[440px] w-[440px] rounded-full border border-[#e8e4d7] sm:-top-24 sm:-right-20" />
                    <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:px-10 lg:py-24">
                        <div className="relative z-10">
                            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#e7ddc9] bg-[#f3ecde] px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-[#805a2b] uppercase">
                                <BadgeCheck size={15} />
                                {text('home_hero_badge')}
                            </div>
                            <h1 className="max-w-[620px] font-display text-[46px] leading-[1.05] font-medium tracking-[-0.045em] text-[#173c2e] sm:text-6xl lg:text-[70px]">
                                {text('home_hero_title')}
                                <br />
                                <span className="text-[#ae7741] italic">
                                    {text('home_hero_title_emphasis')}
                                </span>
                            </h1>
                            <p className="mt-7 max-w-xl text-[15px] leading-7 text-[#68736b] sm:text-base sm:leading-8">
                                {text('home_hero_description')}
                            </p>
                            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                                <a
                                    href="#collections"
                                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#173c2e] px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-[#245944]"
                                >
                                    {text('home_hero_primary_cta')}
                                    <ArrowRight
                                        size={16}
                                        className="transition-transform group-hover:translate-x-1"
                                    />
                                </a>
                                <a
                                    href="/"
                                    onClick={handleContactClick}
                                    className="inline-flex items-center justify-center rounded-full border border-[#d9d9cf] px-7 py-4 text-sm font-semibold text-[#294a3a] transition-colors hover:border-[#173c2e] hover:bg-white"
                                >
                                    {text('home_hero_secondary_cta')}
                                </a>
                            </div>
                            <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-[#e8e6de] pt-6 text-xs font-medium text-[#68736b]">
                                <span className="inline-flex items-center gap-2">
                                    <ShieldCheck
                                        size={16}
                                        className="text-[#3e7154]"
                                    />
                                    {text('home_hero_assurance_one')}
                                </span>
                                <span className="inline-flex items-center gap-2">
                                    <Globe2
                                        size={16}
                                        className="text-[#3e7154]"
                                    />
                                    {text('home_hero_assurance_two')}
                                </span>
                            </div>
                        </div>

                        <div className="relative mx-auto w-full max-w-[650px] lg:ml-auto">
                            <img
                                src={image('home_hero_detail_image') ?? ''}
                                alt=""
                                aria-hidden="true"
                                className="absolute -top-5 -left-5 z-10 hidden h-28 w-28 rounded-full border-4 border-[#faf9f5] object-cover shadow-md sm:block"
                            />
                            <div className="relative overflow-hidden rounded-[2rem] bg-[#e6e3d8] p-2.5 shadow-[0_30px_80px_-40px_rgba(27,51,38,0.42)]">
                                <img
                                    src={image('home_hero_main_image') ?? ''}
                                    alt={text('home_hero_main_alt')}
                                    className="aspect-[1.12/1] w-full rounded-[1.5rem] object-cover"
                                    fetchPriority="high"
                                />
                            </div>
                            <div className="absolute right-5 -bottom-5 left-5 flex items-center justify-between gap-4 rounded-2xl border border-[#ebe8df] bg-white p-4 shadow-xl sm:right-auto sm:bottom-7 sm:-left-10 sm:min-w-[280px] sm:p-5">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#edf2e8] text-[#315c40]">
                                    <PackageCheck size={21} />
                                </div>
                                <div className="flex-1">
                                    <p className="font-display text-lg font-semibold text-[#173c2e]">
                                        {text('home_hero_card_title')}
                                    </p>
                                    <p className="mt-1 text-xs text-[#7b827a]">
                                        {text('home_hero_card_description')}
                                    </p>
                                </div>
                                <ArrowUpRight
                                    size={18}
                                    className="text-[#9b7647]"
                                />
                            </div>
                        </div>
                    </div>
                </section>

                <section
                    id="services"
                    className="scroll-mt-24 border-y border-[#e7e6df] bg-[#f1f0e9]"
                >
                    <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 sm:px-8 md:grid-cols-[1fr_auto] md:items-center lg:px-10">
                        <div className="max-w-xl">
                            <p className="text-[10px] font-bold tracking-[0.2em] text-[#9b7041] uppercase">
                                {text('home_services_eyebrow')}
                            </p>
                            <h2 className="mt-2 font-display text-2xl font-medium text-[#173c2e] sm:text-3xl">
                                {text('home_services_title')}
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                            {[
                                ['01', text('home_service_stat_one')],
                                ['02', text('home_service_stat_two')],
                                ['03', text('home_service_stat_three')],
                            ].map(([number, label]) => (
                                <div
                                    key={number}
                                    className="flex items-center gap-3 rounded-xl border border-[#e2e1d8] bg-[#faf9f5] px-4 py-3 sm:block sm:min-w-[148px]"
                                >
                                    <span className="font-display text-xl text-[#b3824b] sm:text-2xl">
                                        {number}
                                    </span>
                                    <p className="text-xs font-semibold text-[#435047] sm:mt-2">
                                        {label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section
                    id="collections"
                    className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24"
                >
                    <div className="mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
                        <div>
                            <p className="text-[10px] font-bold tracking-[0.2em] text-[#9b7041] uppercase">
                                {text('home_categories_eyebrow')}
                            </p>
                            <h2 className="mt-3 max-w-2xl font-display text-4xl leading-tight font-medium tracking-[-0.035em] text-[#173c2e] sm:text-5xl">
                                {text('home_categories_heading')}
                            </h2>
                        </div>
                        <p className="max-w-md text-sm leading-7 text-[#727b73]">
                            {text('home_categories_description')}
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                        {categories.map((category, index) => (
                            <Link
                                key={category.id}
                                href={category.url}
                                className="group overflow-hidden rounded-2xl border border-[#e7e5dc] bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#c5d0c3] hover:shadow-[0_18px_40px_-28px_rgba(23,60,46,0.45)]"
                            >
                                <div className="relative aspect-[1.25/1] overflow-hidden bg-[#eeece3]">
                                    {category.image_url ? (
                                        <img
                                            src={category.image_url}
                                            alt={`${category.name} products`}
                                            loading="lazy"
                                            className={imageClass}
                                        />
                                    ) : (
                                        <div
                                            aria-hidden="true"
                                            className="flex h-full items-center justify-center bg-[radial-gradient(circle_at_30%_25%,#fff_0,#f1eee5_42%,#e6e9df_100%)] text-[#315c40]"
                                        >
                                            <PackageCheck
                                                size={54}
                                                strokeWidth={1.2}
                                            />
                                        </div>
                                    )}
                                    <span className="absolute top-4 left-4 rounded-full bg-[#faf9f5]/90 px-3 py-1.5 text-[10px] font-bold tracking-[0.12em] text-[#52604f] uppercase backdrop-blur">
                                        0{index + 1}
                                    </span>
                                </div>
                                <div className="flex min-h-[130px] items-start justify-between gap-3 p-5">
                                    <div>
                                        <h3 className="font-display text-xl font-semibold text-[#173c2e]">
                                            {category.name}
                                        </h3>
                                        <p className="mt-2 text-xs leading-5 text-[#777f77]">
                                            {categoryDescriptions[
                                                category.name
                                            ] ??
                                                'Browse the available products in this category.'}
                                        </p>
                                        <p className="mt-2 text-[11px] font-semibold text-[#315c40]">
                                            {category.products_count}{' '}
                                            {category.products_count === 1
                                                ? 'product'
                                                : 'products'}
                                        </p>
                                    </div>
                                    <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#e5e5dc] text-[#315c40] transition-all group-hover:border-[#173c2e] group-hover:bg-[#173c2e] group-hover:text-white">
                                        <ArrowUpRight size={15} />
                                    </span>
                                </div>
                            </Link>
                        ))}
                        <div className="flex flex-col justify-between rounded-2xl bg-[#e9ede4] p-6 sm:col-span-2 lg:col-span-1">
                            <div>
                                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#315c40]">
                                    <Sparkles size={20} />
                                </span>
                                <h3 className="mt-5 font-display text-2xl font-medium text-[#173c2e]">
                                    {text('home_category_cta_title')}
                                </h3>
                                <p className="mt-3 text-sm leading-6 text-[#68736b]">
                                    {text('home_category_cta_description')}
                                </p>
                            </div>
                            <a
                                href="/"
                                onClick={handleContactClick}
                                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#315c40]"
                            >
                                {text('home_category_cta_link')}{' '}
                                <ArrowRight size={16} />
                            </a>
                        </div>
                    </div>
                </section>

                <section
                    id="sustainability"
                    className="scroll-mt-24 overflow-hidden bg-[#173c2e] text-white"
                >
                    <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">
                        <div className="relative">
                            <img
                                src={
                                    image('home_sustainability_detail_image') ??
                                    ''
                                }
                                alt=""
                                aria-hidden="true"
                                className="absolute -bottom-5 -left-5 z-10 h-24 w-24 rounded-full border-4 border-[#173c2e] object-cover"
                            />
                            <img
                                src={
                                    image('home_sustainability_main_image') ??
                                    ''
                                }
                                alt={text('home_sustainability_main_alt')}
                                loading="lazy"
                                className="relative aspect-[1.25/1] w-full rounded-3xl object-cover"
                            />
                        </div>
                        <div className="relative">
                            <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-[#dfc293] uppercase">
                                <Leaf size={15} />{' '}
                                {text('home_sustainability_eyebrow')}
                            </span>
                            <h2 className="mt-5 font-display text-4xl leading-tight font-medium tracking-[-0.035em] sm:text-5xl">
                                {text('home_sustainability_title')}
                                <br />
                                <span className="text-[#dfc293] italic">
                                    {text('home_sustainability_title_emphasis')}
                                </span>
                            </h2>
                            <p className="mt-6 max-w-lg text-sm leading-7 text-white/75 sm:text-base">
                                {text('home_sustainability_description')}
                            </p>
                            <Link
                                href="/sustainability"
                                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f5f2e9] px-6 py-3.5 text-sm font-bold text-[#173c2e] transition-colors hover:bg-[#dfc293]"
                            >
                                {text('home_sustainability_cta')}
                                <ArrowRight size={16} />
                            </Link>
                        </div>
                    </div>
                </section>

                <section id="about" className="scroll-mt-24 bg-[#f1f0e9]">
                    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
                        <div className="mx-auto max-w-3xl text-center">
                            <p className="text-[10px] font-bold tracking-[0.2em] text-[#9b7041] uppercase">
                                {text('home_about_eyebrow')}
                            </p>
                            <h2 className="mt-3 font-display text-4xl leading-tight font-medium tracking-[-0.035em] text-[#173c2e] sm:text-5xl">
                                {text('home_about_heading')}
                            </h2>
                            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#727b73] sm:text-base">
                                {text('home_about_description')}
                            </p>
                        </div>
                        <div className="mt-11 grid gap-4 md:grid-cols-3">
                            {[
                                {
                                    icon: ShieldCheck,
                                    title: text('home_about_card_one_title'),
                                    text: text('home_about_card_one_text'),
                                },
                                {
                                    icon: Sparkles,
                                    title: text('home_about_card_two_title'),
                                    text: text('home_about_card_two_text'),
                                },
                                {
                                    icon: Globe2,
                                    title: text('home_about_card_three_title'),
                                    text: text('home_about_card_three_text'),
                                },
                            ].map(({ icon: Icon, title, text }) => (
                                <article
                                    key={title}
                                    className="rounded-2xl border border-[#e2e1d8] bg-[#faf9f5] p-6 sm:p-7"
                                >
                                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e9ede4] text-[#315c40]">
                                        <Icon size={21} />
                                    </span>
                                    <h3 className="mt-5 font-display text-xl font-semibold text-[#173c2e]">
                                        {title}
                                    </h3>
                                    <p className="mt-2 text-sm leading-6 text-[#727b73]">
                                        {text}
                                    </p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section
                    id="contact"
                    className="mx-auto grid max-w-7xl scroll-mt-24 gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-10 lg:py-24"
                >
                    <div>
                        <p className="text-[10px] font-bold tracking-[0.2em] text-[#9b7041] uppercase">
                            {text('home_contact_eyebrow')}
                        </p>
                        <h2 className="mt-3 font-display text-4xl leading-tight font-medium tracking-[-0.035em] text-[#173c2e] sm:text-5xl">
                            {text('home_contact_heading')}
                        </h2>
                        <p className="mt-5 max-w-md text-sm leading-7 text-[#727b73]">
                            {text('home_contact_description')}
                        </p>

                        <div className="mt-9 space-y-5">
                            <a
                                href={companyInfo.phoneHref}
                                className="group flex items-center gap-4"
                            >
                                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e9ede4] text-[#315c40] transition-colors group-hover:bg-[#dce6d8]">
                                    <Phone size={18} />
                                </span>
                                <span>
                                    <span className="block text-[10px] font-bold tracking-[0.15em] text-[#858b83] uppercase">
                                        {text('home_contact_phone_label')}
                                    </span>
                                    <span className="mt-1 block text-sm font-semibold text-[#294a3a]">
                                        {companyInfo.phone}
                                    </span>
                                </span>
                            </a>
                            <a
                                href={companyInfo.emailHref}
                                className="group flex items-center gap-4"
                            >
                                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e9ede4] text-[#315c40] transition-colors group-hover:bg-[#dce6d8]">
                                    <Mail size={18} />
                                </span>
                                <span>
                                    <span className="block text-[10px] font-bold tracking-[0.15em] text-[#858b83] uppercase">
                                        {text('home_contact_email_label')}
                                    </span>
                                    <span className="mt-1 block text-sm font-semibold text-[#294a3a]">
                                        {companyInfo.email}
                                    </span>
                                </span>
                            </a>
                            <div className="flex items-start gap-4">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e9ede4] text-[#315c40]">
                                    <MapPin size={18} />
                                </span>
                                <span>
                                    <span className="block text-[10px] font-bold tracking-[0.15em] text-[#858b83] uppercase">
                                        {text('home_contact_address_label')}
                                    </span>
                                    <span className="mt-1 block max-w-xs text-sm leading-6 font-semibold text-[#294a3a]">
                                        {companyInfo.address}
                                    </span>
                                </span>
                            </div>
                        </div>
                    </div>

                    <form
                        onSubmit={handleInquiry}
                        className="rounded-3xl border border-[#e7e5dc] bg-white p-5 shadow-[0_22px_60px_-45px_rgba(23,60,46,0.4)] sm:p-8"
                    >
                        <div className="mb-7">
                            <h3 className="font-display text-2xl font-semibold text-[#173c2e]">
                                {text('home_inquiry_title')}
                            </h3>
                            <p className="mt-2 text-sm text-[#80867e]">
                                {text('home_inquiry_description')}
                            </p>
                        </div>
                        <div className="grid gap-5 sm:grid-cols-2">
                            <label className="block">
                                <span className="mb-2 block text-xs font-bold text-[#435047]">
                                    {text('home_inquiry_name_label')}
                                </span>
                                <input
                                    name="name"
                                    type="text"
                                    required
                                    autoComplete="name"
                                    placeholder={text(
                                        'home_inquiry_name_placeholder',
                                    )}
                                    className="w-full rounded-xl border border-[#e2e1d8] bg-[#fcfbf8] px-4 py-3.5 text-sm text-[#202923] transition outline-none focus:border-[#63846a] focus:ring-2 focus:ring-[#63846a]/15"
                                />
                            </label>
                            <label className="block">
                                <span className="mb-2 block text-xs font-bold text-[#435047]">
                                    {text('home_inquiry_email_label')}
                                </span>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    autoComplete="email"
                                    placeholder={text(
                                        'home_inquiry_email_placeholder',
                                    )}
                                    className="w-full rounded-xl border border-[#e2e1d8] bg-[#fcfbf8] px-4 py-3.5 text-sm text-[#202923] transition outline-none focus:border-[#63846a] focus:ring-2 focus:ring-[#63846a]/15"
                                />
                            </label>
                            <label className="block sm:col-span-2">
                                <span className="mb-2 block text-xs font-bold text-[#435047]">
                                    {text('home_inquiry_message_label')}
                                </span>
                                <textarea
                                    name="message"
                                    required
                                    rows={4}
                                    placeholder={text(
                                        'home_inquiry_message_placeholder',
                                    )}
                                    className="w-full resize-y rounded-xl border border-[#e2e1d8] bg-[#fcfbf8] px-4 py-3.5 text-sm text-[#202923] transition outline-none focus:border-[#63846a] focus:ring-2 focus:ring-[#63846a]/15"
                                />
                            </label>
                        </div>
                        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-xs leading-5 text-[#858b83]">
                                {text('home_inquiry_note')}
                            </p>
                            <button
                                type="submit"
                                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#173c2e] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#245944]"
                            >
                                {text('home_inquiry_submit')}{' '}
                                <ArrowRight size={16} />
                            </button>
                        </div>
                    </form>
                </section>
            </main>
        </>
    );
}
