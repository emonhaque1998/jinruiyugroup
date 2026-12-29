import { Head, Link, router } from '@inertiajs/react';
import { ArrowDownToLine, ArrowRight, BookOpen, Search } from 'lucide-react';
import { useEffect, useState } from 'react';
import { usePublicContent } from '@/hooks/use-public-content';

type Product = {
    id: number;
    title: string;
    code: string;
    category: string;
    description: string | null;
    pdf_url: string;
    image_url: string | null;
};

type Props = {
    products: Product[];
    categories: Category[];
    selectedCategory: Category | null;
    search: string;
    pagination: Pagination;
};

type Category = {
    id: number;
    name: string;
};

type Pagination = {
    current_page: number;
    last_page: number;
    from: number | null;
    to: number | null;
    total: number;
    previous_url: string | null;
    next_url: string | null;
    pages: { number: number; url: string; active: boolean }[];
};

export default function ProductIndex({
    products,
    categories,
    selectedCategory,
    search,
    pagination,
}: Props) {
    const { text, companyInfo } = usePublicContent();
    const [query, setQuery] = useState(search);

    useEffect(() => {
        const normalizedQuery = query.trim();

        if (normalizedQuery === search) {
            return;
        }

        const timeout = window.setTimeout(() => {
            const params = new URLSearchParams(window.location.search);
            params.delete('page');

            if (normalizedQuery) {
                params.set('search', normalizedQuery);
            } else {
                params.delete('search');
            }

            const queryString = params.toString();
            const url = `${window.location.pathname}${queryString ? `?${queryString}` : ''}`;

            router.get(
                url,
                {},
                {
                    preserveScroll: true,
                    preserveState: true,
                    replace: true,
                    only: ['products', 'search', 'pagination'],
                },
            );
        }, 300);

        return () => window.clearTimeout(timeout);
    }, [query, search]);

    function withSearch(path: string): string {
        return search ? `${path}?search=${encodeURIComponent(search)}` : path;
    }

    return (
        <>
            <Head
                title={
                    selectedCategory
                        ? `${selectedCategory.name} Products | ${companyInfo.name}`
                        : text('products_meta_title')
                }
            >
                <meta
                    name="description"
                    content={text('products_meta_description')}
                />
            </Head>
            <main className="min-h-screen bg-[#f9faf6] text-[#1a1c1b]">
                <section className="border-b border-[#dce5de] bg-[#f3f4f1]">
                    <div className="mx-auto flex max-w-7xl flex-col gap-7 px-4 py-10 sm:px-6 sm:py-14 lg:flex-row lg:items-end lg:justify-between lg:px-8 lg:py-16">
                        <div className="max-w-3xl">
                            <p className="mb-3 text-xs font-bold tracking-[0.18em] text-[#8e4e00] uppercase">
                                {selectedCategory?.name ??
                                    text('products_eyebrow')}
                            </p>
                            <h1 className="font-display text-[2.4rem] leading-[1.08] font-semibold tracking-tight sm:text-5xl lg:text-[3.4rem]">
                                {selectedCategory
                                    ? `${selectedCategory.name} products`
                                    : text('products_heading')}
                            </h1>
                            <p className="mt-4 max-w-2xl text-sm leading-6 text-[#52615a] sm:text-base sm:leading-7">
                                {selectedCategory
                                    ? `Browse listed products in the ${selectedCategory.name} category, then open an item to review its details or request a sample.`
                                    : text('products_description')}
                            </p>
                        </div>
                        <label className="relative block w-full lg:max-w-sm">
                            <span className="mb-2 block text-xs font-bold tracking-[0.12em] text-[#65716b] uppercase">
                                {text('products_search_label')}
                            </span>
                            <Search
                                size={18}
                                aria-hidden="true"
                                className="absolute top-[42px] left-3.5 text-[#65716b]"
                            />
                            <input
                                type="search"
                                value={query}
                                onChange={(event) =>
                                    setQuery(event.target.value)
                                }
                                placeholder={text(
                                    'products_search_placeholder',
                                )}
                                className="w-full rounded-lg border border-[#c0c8c3] bg-white py-3 pr-4 pl-11 text-sm transition outline-none placeholder:text-[#89918c] focus:border-[#023727] focus:ring-2 focus:ring-[#023727]/15"
                            />
                        </label>
                    </div>
                </section>

                <section
                    id="product-grid"
                    className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8"
                >
                    <div className="mb-6 flex flex-col gap-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <p className="text-xs font-bold tracking-[0.16em] text-[#8e4e00] uppercase">
                                    {selectedCategory?.name ??
                                        text('products_grid_eyebrow')}
                                </p>
                                <h2 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
                                    {selectedCategory
                                        ? `${selectedCategory.name} products`
                                        : text('products_grid_heading')}
                                </h2>
                            </div>
                            <p
                                className="text-sm text-[#65716b]"
                                aria-live="polite"
                            >
                                {pagination.total}{' '}
                                {pagination.total === 1
                                    ? text('products_count_one')
                                    : text('products_count_many')}
                            </p>
                        </div>
                        {categories.length > 0 && (
                            <div
                                className="flex gap-2 overflow-x-auto pb-2"
                                role="group"
                                aria-label={text('products_filter_label')}
                            >
                                <Link
                                    href={withSearch('/products')}
                                    aria-current={
                                        selectedCategory ? undefined : 'page'
                                    }
                                    className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                                        selectedCategory
                                            ? 'border border-[#c0c8c3] bg-white text-[#52615a] hover:border-[#023727] hover:text-[#023727]'
                                            : 'bg-[#023727] text-white'
                                    }`}
                                >
                                    {text('products_all_link')}
                                </Link>
                                {categories.map((category) => {
                                    const active =
                                        selectedCategory?.id === category.id;

                                    return (
                                        <Link
                                            key={category.id}
                                            href={withSearch(
                                                `/products/categories/${category.id}`,
                                            )}
                                            aria-current={
                                                active ? 'page' : undefined
                                            }
                                            className={`shrink-0 rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                                                active
                                                    ? 'bg-[#023727] text-white'
                                                    : 'border border-[#c0c8c3] bg-white text-[#52615a] hover:border-[#023727] hover:text-[#023727]'
                                            }`}
                                        >
                                            {category.name}
                                        </Link>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {products.length > 0 ? (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
                            {products.map((product, index) => (
                                <article
                                    key={product.id}
                                    className="group flex min-h-72 flex-col overflow-hidden rounded-xl border border-[#dce5de] bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"
                                >
                                    <div
                                        className={`relative flex h-36 items-center justify-center overflow-hidden ${
                                            index % 3 === 0
                                                ? 'bg-[#e6eee8]'
                                                : index % 3 === 1
                                                  ? 'bg-[#f4ece2]'
                                                  : 'bg-[#e9ece8]'
                                        }`}
                                    >
                                        {product.image_url ? (
                                            <img
                                                src={product.image_url}
                                                alt={product.title}
                                                loading="lazy"
                                                className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
                                            />
                                        ) : (
                                            <>
                                                <div
                                                    aria-hidden="true"
                                                    className="absolute -top-12 -right-7 size-40 rounded-full border border-[#023727]/10"
                                                />
                                                <div
                                                    aria-hidden="true"
                                                    className="absolute -top-6 -right-1 size-28 rounded-full border border-[#023727]/10"
                                                />
                                                <span className="relative flex size-16 items-center justify-center rounded-2xl bg-white/80 text-[#023727] shadow-sm">
                                                    <BookOpen
                                                        size={29}
                                                        strokeWidth={1.6}
                                                        aria-hidden="true"
                                                    />
                                                </span>
                                            </>
                                        )}
                                        <span className="absolute bottom-3 left-4 font-mono text-[11px] font-medium tracking-wide text-[#52615a]">
                                            {product.code}
                                        </span>
                                    </div>
                                    <div className="flex flex-1 flex-col p-5">
                                        <span className="mb-3 w-fit rounded-full bg-[#ffeee2] px-3 py-1 text-[11px] font-bold text-[#6b3b00]">
                                            {product.category}
                                        </span>
                                        <h3 className="font-display text-xl leading-snug font-semibold">
                                            <Link
                                                href={`/products/${product.id}`}
                                                className="transition hover:text-[#8e4e00]"
                                            >
                                                {product.title}
                                            </Link>
                                        </h3>
                                        <p className="mt-2 flex-1 text-sm leading-6 text-[#65716b]">
                                            {product.description ||
                                                text(
                                                    'products_fallback_description',
                                                )}
                                        </p>
                                        <Link
                                            href={`/products/${product.id}`}
                                            className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-[#023727] hover:text-[#8e4e00]"
                                        >
                                            {text('products_details_link')}
                                            <ArrowRight
                                                size={16}
                                                aria-hidden="true"
                                            />
                                        </Link>
                                        <a
                                            href={product.pdf_url}
                                            className="mt-5 inline-flex items-center justify-between border-t border-[#e7e8e5] pt-4 text-sm font-bold text-[#023727] transition hover:text-[#8e4e00]"
                                        >
                                            <span className="inline-flex items-center gap-2">
                                                <ArrowDownToLine
                                                    size={17}
                                                    aria-hidden="true"
                                                />
                                                {text('products_pdf_link')}
                                            </span>
                                            <ArrowRight
                                                size={17}
                                                aria-hidden="true"
                                            />
                                        </a>
                                    </div>
                                </article>
                            ))}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-dashed border-[#c0c8c3] bg-white px-6 py-14 text-center">
                            <BookOpen
                                className="mx-auto text-[#8e9a92]"
                                size={34}
                                aria-hidden="true"
                            />
                            <h3 className="mt-4 font-display text-xl font-semibold">
                                {search
                                    ? text('products_empty_search_heading')
                                    : selectedCategory
                                      ? text('products_empty_category_heading')
                                      : text('products_empty_heading')}
                            </h3>
                            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#65716b]">
                                {search
                                    ? text('products_empty_search_description')
                                    : selectedCategory
                                      ? text(
                                            'products_empty_category_description',
                                        )
                                      : text('products_empty_description')}
                            </p>
                            {query && (
                                <button
                                    type="button"
                                    onClick={() => setQuery('')}
                                    className="mt-5 text-sm font-bold text-[#023727] underline underline-offset-4"
                                >
                                    {text('products_clear_search')}
                                </button>
                            )}
                        </div>
                    )}

                    {pagination.last_page > 1 && (
                        <nav
                            aria-label={text('products_pagination_label')}
                            className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#dce5de] pt-5 sm:flex-row"
                        >
                            <p className="text-sm text-[#65716b]">
                                {text('products_showing')} {pagination.from}–
                                {pagination.to}{' '}
                                {text('products_showing_middle')}{' '}
                                {pagination.total} {text('products_count_many')}
                            </p>
                            <div className="flex items-center gap-1">
                                {pagination.previous_url ? (
                                    <Link
                                        href={pagination.previous_url}
                                        className="rounded-md px-3 py-2 text-sm font-semibold text-[#023727] hover:bg-[#e6eee8]"
                                    >
                                        {text('products_previous')}
                                    </Link>
                                ) : (
                                    <span className="cursor-not-allowed rounded-md px-3 py-2 text-sm text-[#a0a9a3]">
                                        {text('products_previous')}
                                    </span>
                                )}
                                {pagination.pages.map((page) => (
                                    <Link
                                        key={page.number}
                                        href={page.url}
                                        aria-current={
                                            page.active ? 'page' : undefined
                                        }
                                        className={`min-w-9 rounded-md px-3 py-2 text-center text-sm font-semibold ${
                                            page.active
                                                ? 'bg-[#023727] text-white'
                                                : 'text-[#52615a] hover:bg-[#e6eee8]'
                                        }`}
                                    >
                                        {page.number}
                                    </Link>
                                ))}
                                {pagination.next_url ? (
                                    <Link
                                        href={pagination.next_url}
                                        className="rounded-md px-3 py-2 text-sm font-semibold text-[#023727] hover:bg-[#e6eee8]"
                                    >
                                        {text('products_next')}
                                    </Link>
                                ) : (
                                    <span className="cursor-not-allowed rounded-md px-3 py-2 text-sm text-[#a0a9a3]">
                                        {text('products_next')}
                                    </span>
                                )}
                            </div>
                        </nav>
                    )}
                </section>

                <section id="about" className="bg-[#023727] text-white">
                    <div className="mx-auto flex max-w-7xl flex-col gap-5 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8 lg:py-14">
                        <div>
                            <p className="text-xs font-bold tracking-[0.18em] text-[#d9b78c] uppercase">
                                {companyInfo.name}
                            </p>
                            <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">
                                {text('products_about_heading')}
                            </h2>
                            <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75">
                                {text('products_about_description')}
                            </p>
                        </div>
                        <a
                            href={companyInfo.emailHref}
                            className="inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-bold text-[#023727] hover:bg-[#f3f4f1]"
                        >
                            {text('products_contact_button')}{' '}
                            <ArrowRight size={17} aria-hidden="true" />
                        </a>
                    </div>
                </section>
            </main>
        </>
    );
}
