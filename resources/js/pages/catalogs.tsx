import { Head, Link } from '@inertiajs/react';
import { ArrowRight, BadgeCheck, BookOpen, Download, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { usePublicContent } from '@/hooks/use-public-content';

type Catalog = {
    id: number;
    name: string;
    pdf_url: string;
};

type Props = {
    catalogs: Catalog[];
    companyProfileAvailable: boolean;
};

export default function Catalogs({ catalogs, companyProfileAvailable }: Props) {
    const { text } = usePublicContent();
    const [query, setQuery] = useState('');
    const filteredCatalogs = useMemo(() => {
        const search = query.trim().toLowerCase();
        return catalogs.filter((catalog) =>
            catalog.name.toLowerCase().includes(search),
        );
    }, [catalogs, query]);

    return (
        <>
            <Head title={text('catalogs_meta_title')}>
                <meta name="description" content={text('catalogs_meta_description')} />
            </Head>
            <main className="min-h-screen bg-[#f9faf6] text-[#1a1c1b]">
                <section className="border-b border-[#dce5de] bg-[#f3f4f1]">
                    <div className="mx-auto flex max-w-7xl flex-col gap-7 px-4 py-10 sm:px-6 sm:py-14 lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:py-16">
                        <div className="max-w-3xl">
                            <p className="mb-3 text-xs font-bold tracking-[0.18em] text-[#8e4e00] uppercase">
                                {text('catalogs_eyebrow')}
                            </p>
                            <h1 className="font-display text-[2.4rem] leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-[3.4rem]">
                                {text('catalogs_heading')}
                            </h1>
                            <p className="mt-4 max-w-2xl text-sm leading-6 text-[#52615a] sm:text-base sm:leading-7">
                                {text('catalogs_description')}
                            </p>
                        </div>
                        <label className="relative block w-full lg:max-w-sm">
                            <span className="mb-2 block text-xs font-bold tracking-[0.12em] text-[#65716b] uppercase">
                                {text('catalogs_search_label')}
                            </span>
                            <Search size={18} aria-hidden="true" className="absolute top-[42px] left-3.5 text-[#65716b]" />
                            <input
                                type="search"
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                placeholder={text('catalogs_search_placeholder')}
                                className="w-full rounded-lg border border-[#c0c8c3] bg-white py-3 pr-4 pl-11 text-sm outline-none focus:border-[#023727] focus:ring-2 focus:ring-[#023727]/15"
                            />
                        </label>
                    </div>
                </section>
                <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
                    <div className="mb-10 grid grid-cols-1 items-stretch gap-4 md:grid-cols-2 md:gap-6">
                        <article className="flex flex-col justify-between gap-6 rounded-xl bg-[#023727] p-5 text-white sm:p-8">
                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-xs font-medium tracking-wide text-[#ffdec0]">
                                        {text('catalogs_company_profile_label')}
                                    </span>
                                    <BadgeCheck size={24} className="text-[#ffdec0]" aria-hidden="true" />
                                </div>
                                <h2 className="mt-5 font-display text-2xl font-semibold sm:text-3xl">
                                    {text('catalogs_company_profile_title')}
                                </h2>
                                <p className="mt-3 max-w-xl text-sm leading-6 text-white/80">
                                    {text('catalogs_company_profile_description')}
                                </p>
                            </div>
                            {companyProfileAvailable && (
                                <a href="/company-profile" className="inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-bold text-[#023727] transition hover:bg-[#ffdec0]">
                                    {text('catalogs_company_profile_button')}
                                    <Download size={17} aria-hidden="true" />
                                </a>
                            )}
                        </article>
                        <article className="flex flex-col justify-between gap-6 rounded-xl border border-[#c0c8c3] bg-white p-5 shadow-sm sm:p-8">
                            <div>
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-xs font-medium tracking-wide text-[#023727]">
                                        {text('catalogs_main_eyebrow')}
                                    </span>
                                    <BookOpen size={24} className="text-[#023727]" aria-hidden="true" />
                                </div>
                                <h2 className="mt-5 font-display text-2xl font-semibold sm:text-3xl">
                                    {text('catalogs_main_title')}
                                </h2>
                                <p className="mt-3 max-w-xl text-sm leading-6 text-[#52615a]">
                                    {text('catalogs_main_description')}
                                </p>
                            </div>
                            <Link href="/products" className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#023727] px-4 py-3 text-sm font-bold text-white transition hover:bg-[#1f4e3d]">
                                {text('catalogs_main_button')}
                                <ArrowRight size={17} aria-hidden="true" />
                            </Link>
                        </article>
                    </div>
                    <div className="mb-5">
                        <p className="text-xs font-bold tracking-[0.16em] text-[#8e4e00] uppercase">
                            Catalogs
                        </p>
                        <h2 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
                            Download catalogs
                        </h2>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {filteredCatalogs.map((catalog) => (
                            <article key={catalog.id} className="flex flex-col justify-between rounded-xl border border-[#dce5de] bg-white p-6 shadow-sm">
                                <h2 className="font-display text-xl font-semibold">{catalog.name}</h2>
                                <a href={catalog.pdf_url} className="mt-6 inline-flex w-fit items-center gap-2 rounded-lg bg-[#023727] px-4 py-3 text-sm font-bold text-white">
                                    <Download size={17} aria-hidden="true" />
                                    Download PDF
                                </a>
                            </article>
                        ))}
                    </div>
                    {filteredCatalogs.length === 0 && (
                        <p className="rounded-xl border border-[#dce5de] bg-white p-8 text-center text-sm text-[#65716b]">
                            No catalogs found.
                        </p>
                    )}
                </section>
            </main>
        </>
    );
}
