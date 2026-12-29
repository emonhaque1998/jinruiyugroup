import { Head, Link } from '@inertiajs/react';
import {
    ArrowDownToLine,
    ArrowLeft,
    ArrowRight,
    BookOpen,
    Check,
    FileText,
} from 'lucide-react';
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

type RelatedProduct = Pick<
    Product,
    'id' | 'title' | 'code' | 'category' | 'image_url'
>;

type Props = {
    product: Product;
    relatedProducts: RelatedProduct[];
};

export default function ProductShow({ product, relatedProducts }: Props) {
    const { text } = usePublicContent();

    return (
        <>
            <Head title={`${product.title} · ${product.code}`}>
                <meta
                    name="description"
                    content={
                        product.description ??
                        `${product.title} garment accessories product.`
                    }
                />
            </Head>
            <main className="bg-[#f9faf6] text-[#1a1c1b]">
                <section className="mx-auto max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
                    <nav
                        aria-label="Breadcrumb"
                        className="mb-7 flex flex-wrap items-center gap-2 text-xs font-medium text-[#65716b] sm:text-sm"
                    >
                        <Link
                            href="/products"
                            className="inline-flex items-center gap-1.5 transition hover:text-[#023727]"
                        >
                            <ArrowLeft size={15} aria-hidden="true" />
                            {text('product_back_link')}
                        </Link>
                        <span aria-hidden="true">/</span>
                        <span>{product.category}</span>
                        <span aria-hidden="true">/</span>
                        <span className="font-mono text-[#414944]">
                            {product.code}
                        </span>
                    </nav>

                    <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
                        <div>
                            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-[#dce5de] bg-[#e6eee8]">
                                {product.image_url ? (
                                    <img
                                        src={product.image_url}
                                        alt={product.title}
                                        className="absolute inset-0 size-full object-cover"
                                    />
                                ) : (
                                    <>
                                        <div
                                            aria-hidden="true"
                                            className="absolute -top-20 -right-14 size-72 rounded-full border border-[#023727]/10"
                                        />
                                        <div
                                            aria-hidden="true"
                                            className="absolute -top-5 -right-1 size-48 rounded-full border border-[#023727]/10"
                                        />
                                        <div
                                            aria-hidden="true"
                                            className="absolute -bottom-28 -left-16 size-64 rounded-full border border-[#8e4e00]/10"
                                        />
                                        <div className="relative flex size-36 items-center justify-center rounded-[2rem] border border-white/80 bg-white/75 text-[#023727] shadow-xl shadow-[#023727]/10 sm:size-44">
                                            <BookOpen
                                                size={72}
                                                strokeWidth={1.2}
                                                aria-hidden="true"
                                            />
                                        </div>
                                    </>
                                )}
                                <span className="absolute bottom-4 left-4 rounded-md bg-white/85 px-3 py-2 font-mono text-xs font-semibold tracking-wide text-[#414944] backdrop-blur">
                                    {product.code}
                                </span>
                                <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-full bg-[#023727] px-3 py-1.5 text-[11px] font-bold text-white">
                                    <Check size={13} aria-hidden="true" />
                                    {text('product_badge')}
                                </span>
                            </div>

                            <div className="mt-4 grid grid-cols-3 gap-3">
                                {[
                                    text('product_feature_one'),
                                    text('product_feature_two'),
                                    text('product_feature_three'),
                                ].map((feature) => (
                                    <div
                                        key={feature}
                                        className="flex min-h-20 items-center justify-center rounded-lg border border-[#dce5de] bg-white px-2 py-3 text-center text-[11px] leading-4 font-semibold text-[#52615a] sm:text-xs"
                                    >
                                        <span className="mr-1.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#e6eee8] text-[#1f6e4a]">
                                            <Check
                                                size={12}
                                                aria-hidden="true"
                                            />
                                        </span>
                                        {feature}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col pt-1 lg:pt-4">
                            <span className="w-fit rounded-full bg-[#ffeee2] px-3 py-1.5 text-xs font-bold text-[#6b3b00]">
                                {product.category}
                            </span>
                            <p className="mt-5 font-mono text-sm font-medium tracking-wide text-[#023727]">
                                {text('product_sku_prefix')} {product.code}
                            </p>
                            <h1 className="mt-3 font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                                {product.title}
                            </h1>
                            <p className="mt-5 text-sm leading-7 text-[#52615a] sm:text-base">
                                {product.description ||
                                    text('product_fallback_description')}
                            </p>

                            <div className="mt-7 grid grid-cols-2 gap-3">
                                <div className="rounded-lg border border-[#dce5de] bg-white p-4">
                                    <p className="text-[11px] font-bold tracking-[0.12em] text-[#7b8780] uppercase">
                                        {text('product_category_label')}
                                    </p>
                                    <p className="mt-1.5 text-sm font-semibold text-[#1a1c1b]">
                                        {product.category}
                                    </p>
                                </div>
                                <div className="rounded-lg border border-[#dce5de] bg-white p-4">
                                    <p className="text-[11px] font-bold tracking-[0.12em] text-[#7b8780] uppercase">
                                        {text('product_format_label')}
                                    </p>
                                    <p className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1a1c1b]">
                                        <FileText
                                            size={15}
                                            className="text-[#8e4e00]"
                                            aria-hidden="true"
                                        />
                                        {text('product_pdf_type')}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                                <a
                                    href={product.pdf_url}
                                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-[#023727] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1f4e3d]"
                                >
                                    <ArrowDownToLine
                                        size={18}
                                        aria-hidden="true"
                                    />
                                    {text('product_pdf_download')}
                                </a>
                                <Link
                                    href={`/request-a-quote?product_id=${product.id}`}
                                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[#c0c8c3] bg-white px-5 py-3 text-sm font-bold text-[#023727] transition hover:bg-[#f3f4f1]"
                                >
                                    {text('product_quote_button')}
                                    <ArrowRight size={16} aria-hidden="true" />
                                </Link>
                            </div>
                            <p className="mt-3 text-xs leading-5 text-[#7b8780]">
                                {text('product_sheet_note')}
                            </p>
                        </div>
                    </div>
                </section>

                <section className="border-y border-[#dce5de] bg-white">
                    <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:px-6 md:grid-cols-[0.7fr_1.3fr] md:items-center lg:px-8">
                        <div>
                            <p className="text-xs font-bold tracking-[0.16em] text-[#8e4e00] uppercase">
                                {text('product_info_eyebrow')}
                            </p>
                            <h2 className="mt-2 font-display text-2xl font-semibold">
                                {text('product_info_heading')}
                            </h2>
                        </div>
                        <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <div className="rounded-lg bg-[#f7f8f5] p-4">
                                <dt className="text-xs text-[#65716b]">
                                    {text('product_name_label')}
                                </dt>
                                <dd className="mt-1 text-sm font-semibold">
                                    {product.title}
                                </dd>
                            </div>
                            <div className="rounded-lg bg-[#f7f8f5] p-4">
                                <dt className="text-xs text-[#65716b]">
                                    {text('product_code_label')}
                                </dt>
                                <dd className="mt-1 font-mono text-sm font-semibold">
                                    {product.code}
                                </dd>
                            </div>
                            <div className="rounded-lg bg-[#f7f8f5] p-4">
                                <dt className="text-xs text-[#65716b]">
                                    {text('product_category_field_label')}
                                </dt>
                                <dd className="mt-1 text-sm font-semibold">
                                    {product.category}
                                </dd>
                            </div>
                        </dl>
                    </div>
                </section>

                {relatedProducts.length > 0 && (
                    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
                        <div className="mb-5 flex items-end justify-between gap-4">
                            <div>
                                <p className="text-xs font-bold tracking-[0.16em] text-[#8e4e00] uppercase">
                                    {text('product_related_eyebrow')}
                                </p>
                                <h2 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
                                    {text('product_related_heading')}{' '}
                                    {product.category}
                                </h2>
                            </div>
                            <Link
                                href="/products"
                                className="hidden items-center gap-1 text-sm font-bold text-[#023727] hover:text-[#8e4e00] sm:inline-flex"
                            >
                                {text('product_back_link')}
                                <ArrowRight size={16} aria-hidden="true" />
                            </Link>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {relatedProducts.map((related) => (
                                <Link
                                    key={related.id}
                                    href={`/products/${related.id}`}
                                    className="group flex items-center justify-between gap-4 rounded-xl border border-[#dce5de] bg-white p-4 transition hover:border-[#9db3a5] hover:shadow-sm"
                                >
                                    {related.image_url && (
                                        <img
                                            src={related.image_url}
                                            alt={related.title}
                                            className="size-14 shrink-0 rounded-md object-cover"
                                        />
                                    )}
                                    <span className="min-w-0">
                                        <span className="block truncate font-semibold text-[#1a1c1b] group-hover:text-[#023727]">
                                            {related.title}
                                        </span>
                                        <span className="mt-1 block font-mono text-xs text-[#65716b]">
                                            {related.code}
                                        </span>
                                    </span>
                                    <ArrowRight
                                        size={18}
                                        className="shrink-0 text-[#023727]"
                                        aria-hidden="true"
                                    />
                                </Link>
                            ))}
                        </div>
                    </section>
                )}
            </main>
        </>
    );
}
