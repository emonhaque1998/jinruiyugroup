import { Head, Link, useForm } from '@inertiajs/react';
import {
    ArrowLeft,
    ClipboardCheck,
    FileText,
    Package,
    Truck,
} from 'lucide-react';
import type { FormEvent } from 'react';
import { usePublicContent } from '@/hooks/use-public-content';

type Product = {
    id: number;
    title: string;
    code: string;
    category: string;
};

type Props = {
    products: Product[];
    selectedProductId: number | null;
};

const sampleQuantities = [
    'Standard Swatch Card (5 pcs)',
    'Garment Proto Set (25 pcs)',
    'Salesman Sample Lot (100 pcs)',
];

function FieldError({ message }: { message?: string }) {
    return message ? (
        <p role="alert" className="mt-1 text-xs font-medium text-[#ba1a1a]">
            {message}
        </p>
    ) : null;
}

export default function QuoteRequestPage({
    products,
    selectedProductId,
}: Props) {
    const { text, companyInfo } = usePublicContent();
    const form = useForm({
        product_id: selectedProductId ? String(selectedProductId) : '',
        contact_name: '',
        company: '',
        business_email: '',
        sample_quantity: sampleQuantities[0],
        shipping_address: '',
    });
    const selectedProduct = products.find(
        (product) => String(product.id) === form.data.product_id,
    );

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/request-a-quote', {
            preserveScroll: true,
            onSuccess: () => {
                form.reset(
                    'contact_name',
                    'company',
                    'business_email',
                    'shipping_address',
                );
            },
        });
    }

    return (
        <>
            <Head title={text('quote_heading')}>
                <meta
                    name="description"
                    content={text('quote_meta_description')}
                />
            </Head>
            <main className="flex-1 bg-[#f9faf6] text-[#1a1c1b]">
                <section className="mx-auto flex max-w-7xl flex-col gap-7 px-4 py-7 sm:px-6 sm:py-10 lg:gap-9 lg:px-8 lg:py-12">
                    <Link
                        href={
                            selectedProduct
                                ? `/products/${selectedProduct.id}`
                                : '/products'
                        }
                        className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#52615a] transition hover:text-[#023727]"
                    >
                        <ArrowLeft size={17} aria-hidden="true" />
                        {selectedProduct
                            ? text('quote_back_to_product')
                            : text('quote_browse_products')}
                    </Link>

                    <div className="max-w-3xl">
                        <p className="text-xs font-bold tracking-[0.16em] text-[#8e4e00] uppercase">
                            {text('quote_eyebrow')}
                        </p>
                        <h1 className="mt-2 font-display text-3xl leading-tight font-semibold tracking-tight sm:text-4xl lg:text-5xl">
                            {text('quote_heading')}
                        </h1>
                        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#52615a] sm:text-base sm:leading-7">
                            {text('quote_description')}
                        </p>
                    </div>

                    <div className="grid items-start gap-6 lg:grid-cols-12 lg:gap-8">
                        <aside className="order-1 lg:order-2 lg:col-span-5">
                            <article className="rounded-xl border border-[#c0c8c3] bg-white p-5 shadow-sm sm:p-6">
                                <span className="text-xs font-bold tracking-[0.14em] text-[#8e4e00] uppercase">
                                    {text('quote_selected_item')}
                                </span>
                                {selectedProduct ? (
                                    <div className="mt-4 flex items-center gap-4">
                                        <span className="flex size-16 shrink-0 items-center justify-center rounded-lg bg-[#e6eee8] text-[#023727] sm:size-20">
                                            <Package
                                                size={32}
                                                strokeWidth={1.5}
                                                aria-hidden="true"
                                            />
                                        </span>
                                        <div className="min-w-0">
                                            <span className="font-mono text-xs font-medium text-[#023727]">
                                                {selectedProduct.code}
                                            </span>
                                            <h2 className="mt-1 font-display text-lg leading-snug font-semibold sm:text-xl">
                                                {selectedProduct.title}
                                            </h2>
                                            <span className="mt-1 block text-sm text-[#65716b]">
                                                {selectedProduct.category}
                                            </span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="mt-4 flex items-center gap-3 rounded-lg bg-[#f3f4f1] p-4 text-sm leading-5 text-[#65716b]">
                                        <FileText
                                            size={20}
                                            className="shrink-0 text-[#023727]"
                                            aria-hidden="true"
                                        />
                                        {text('quote_choose_product')}
                                    </div>
                                )}
                                <div className="mt-5 space-y-3 border-t border-[#e7e8e5] pt-4 text-sm">
                                    <div className="flex items-start justify-between gap-4">
                                        <span className="text-[#65716b]">
                                            {text('quote_office_label')}
                                        </span>
                                        <span className="max-w-[72%] text-right leading-5 font-semibold">
                                            {companyInfo.address}
                                        </span>
                                    </div>
                                    <div className="flex items-start justify-between gap-4">
                                        <span className="text-[#65716b]">
                                            {text('quote_dispatch_label')}
                                        </span>
                                        <span className="text-right font-mono text-xs font-medium sm:text-sm">
                                            {text('quote_dispatch_value')}
                                        </span>
                                    </div>
                                </div>
                            </article>
                        </aside>

                        <div className="order-2 lg:order-1 lg:col-span-7">
                            <form
                                onSubmit={submit}
                                className="flex flex-col gap-5 rounded-xl border border-[#c0c8c3] bg-white p-4 shadow-sm sm:gap-6 sm:p-6 lg:p-8"
                            >
                                {products.length === 0 && (
                                    <div
                                        role="status"
                                        className="rounded-lg border border-[#e6d3b8] bg-[#fff8ee] p-4 text-sm text-[#6b3b00]"
                                    >
                                        {text('quote_no_products')}
                                    </div>
                                )}

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <label className="flex flex-col gap-2 text-sm font-semibold">
                                        {text('quote_contact_name')}
                                        <input
                                            type="text"
                                            required
                                            autoComplete="name"
                                            value={form.data.contact_name}
                                            onChange={(event) =>
                                                form.setData(
                                                    'contact_name',
                                                    event.target.value,
                                                )
                                            }
                                            placeholder={text(
                                                'quote_contact_name_placeholder',
                                            )}
                                            aria-invalid={
                                                !!form.errors.contact_name
                                            }
                                            className="min-h-12 w-full rounded-lg border border-[#c0c8c3] bg-white px-3 text-sm font-normal transition outline-none placeholder:text-[#89918c] focus:border-[#023727] focus:ring-2 focus:ring-[#023727]/15"
                                        />
                                        <FieldError
                                            message={form.errors.contact_name}
                                        />
                                    </label>

                                    <label className="flex flex-col gap-2 text-sm font-semibold">
                                        {text('quote_company')}
                                        <input
                                            type="text"
                                            required
                                            autoComplete="organization"
                                            value={form.data.company}
                                            onChange={(event) =>
                                                form.setData(
                                                    'company',
                                                    event.target.value,
                                                )
                                            }
                                            placeholder={text(
                                                'quote_company_placeholder',
                                            )}
                                            aria-invalid={!!form.errors.company}
                                            className="min-h-12 w-full rounded-lg border border-[#c0c8c3] bg-white px-3 text-sm font-normal transition outline-none placeholder:text-[#89918c] focus:border-[#023727] focus:ring-2 focus:ring-[#023727]/15"
                                        />
                                        <FieldError
                                            message={form.errors.company}
                                        />
                                    </label>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <label className="flex flex-col gap-2 text-sm font-semibold">
                                        {text('quote_email')}
                                        <input
                                            type="email"
                                            required
                                            autoComplete="email"
                                            value={form.data.business_email}
                                            onChange={(event) =>
                                                form.setData(
                                                    'business_email',
                                                    event.target.value,
                                                )
                                            }
                                            placeholder={text(
                                                'quote_email_placeholder',
                                            )}
                                            aria-invalid={
                                                !!form.errors.business_email
                                            }
                                            className="min-h-12 w-full rounded-lg border border-[#c0c8c3] bg-white px-3 text-sm font-normal transition outline-none placeholder:text-[#89918c] focus:border-[#023727] focus:ring-2 focus:ring-[#023727]/15"
                                        />
                                        <FieldError
                                            message={form.errors.business_email}
                                        />
                                    </label>

                                    <label className="flex flex-col gap-2 text-sm font-semibold">
                                        {text('quote_quantity')}
                                        <select
                                            required
                                            value={form.data.sample_quantity}
                                            onChange={(event) =>
                                                form.setData(
                                                    'sample_quantity',
                                                    event.target.value,
                                                )
                                            }
                                            aria-invalid={
                                                !!form.errors.sample_quantity
                                            }
                                            className="min-h-12 w-full rounded-lg border border-[#c0c8c3] bg-white px-3 text-sm font-normal transition outline-none focus:border-[#023727] focus:ring-2 focus:ring-[#023727]/15"
                                        >
                                            {sampleQuantities.map(
                                                (quantity) => (
                                                    <option
                                                        key={quantity}
                                                        value={quantity}
                                                    >
                                                        {quantity}
                                                    </option>
                                                ),
                                            )}
                                        </select>
                                        <FieldError
                                            message={
                                                form.errors.sample_quantity
                                            }
                                        />
                                    </label>
                                </div>

                                <label className="flex flex-col gap-2 text-sm font-semibold">
                                    {text('quote_products')}
                                    <select
                                        required
                                        value={form.data.product_id}
                                        onChange={(event) =>
                                            form.setData(
                                                'product_id',
                                                event.target.value,
                                            )
                                        }
                                        aria-invalid={!!form.errors.product_id}
                                        disabled={products.length === 0}
                                        className="min-h-12 w-full rounded-lg border border-[#c0c8c3] bg-white px-3 text-sm font-normal transition outline-none focus:border-[#023727] focus:ring-2 focus:ring-[#023727]/15 disabled:bg-[#f3f4f1]"
                                    >
                                        <option value="" disabled>
                                            {text('quote_select_product')}
                                        </option>
                                        {products.map((product) => (
                                            <option
                                                key={product.id}
                                                value={product.id}
                                            >
                                                {product.title} · {product.code}
                                            </option>
                                        ))}
                                    </select>
                                    <FieldError
                                        message={form.errors.product_id}
                                    />
                                </label>

                                <label className="flex flex-col gap-2 text-sm font-semibold">
                                    {text('quote_shipping')}
                                    <textarea
                                        rows={4}
                                        required
                                        autoComplete="street-address"
                                        value={form.data.shipping_address}
                                        onChange={(event) =>
                                            form.setData(
                                                'shipping_address',
                                                event.target.value,
                                            )
                                        }
                                        placeholder={text(
                                            'quote_shipping_placeholder',
                                        )}
                                        aria-invalid={
                                            !!form.errors.shipping_address
                                        }
                                        className="w-full resize-y rounded-lg border border-[#c0c8c3] bg-white px-3 py-3 text-sm leading-6 font-normal transition outline-none placeholder:text-[#89918c] focus:border-[#023727] focus:ring-2 focus:ring-[#023727]/15"
                                    />
                                    <FieldError
                                        message={form.errors.shipping_address}
                                    />
                                </label>

                                <div>
                                    <button
                                        type="submit"
                                        disabled={
                                            form.processing ||
                                            products.length === 0
                                        }
                                        className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#023727] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#1f4e3d] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                                    >
                                        {form.processing ? (
                                            text('quote_submitting')
                                        ) : (
                                            <>
                                                {text('quote_submit')}
                                                <Truck
                                                    size={18}
                                                    aria-hidden="true"
                                                />
                                            </>
                                        )}
                                    </button>
                                    {Object.keys(form.errors).length > 0 && (
                                        <p
                                            role="alert"
                                            className="mt-3 text-xs text-[#ba1a1a]"
                                        >
                                            {text('quote_validation_error')}
                                        </p>
                                    )}
                                </div>
                            </form>
                        </div>
                    </div>

                    <div className="flex items-start gap-3 rounded-lg bg-[#e6eee8] px-4 py-3 text-xs leading-5 text-[#414944]">
                        <ClipboardCheck
                            size={17}
                            className="mt-0.5 shrink-0 text-[#1f6e4a]"
                            aria-hidden="true"
                        />
                        {text('quote_saved_note')}
                    </div>
                </section>
            </main>
        </>
    );
}
