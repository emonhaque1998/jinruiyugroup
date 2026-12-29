import { Link, useForm } from '@inertiajs/react';
import { ArrowLeft, FileUp, LoaderCircle } from 'lucide-react';
import type { FormEvent } from 'react';
import ProductAdminLayout from '@/components/product-admin-layout';

type Product = {
    id: number;
    title: string;
    code: string;
    category: string;
    category_id: number | null;
    description: string | null;
    pdf_url: string;
    image_url: string | null;
};

type Category = {
    id: number;
    name: string;
};

type Props = {
    product: Product | null;
    categories: Category[];
};

type ProductForm = {
    title: string;
    code: string;
    category_id: number;
    description: string;
    pdf: File | null;
    image: File | null;
};

export default function ProductFormPage({ product, categories }: Props) {
    const form = useForm<ProductForm>({
        title: product?.title ?? '',
        code: product?.code ?? '',
        category_id: product?.category_id ?? categories[0]?.id ?? 0,
        description: product?.description ?? '',
        pdf: null,
        image: null,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (product) {
            form.transform((data) => ({ ...data, _method: 'put' }));
            form.post(`/admin/products/${product.id}`, { forceFormData: true });
            return;
        }

        form.post('/admin/products', { forceFormData: true });
    }

    return (
        <ProductAdminLayout
            title={product ? 'Edit product' : 'Add a product'}
            description={
                product
                    ? 'Update product details, replace the attached PDF, or change its image.'
                    : 'Create a product card for your storefront and attach its product PDF and an optional image.'
            }
            action={false}
        >
            <div className="mx-auto max-w-3xl">
                <Link
                    href="/admin/products"
                    className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-[#52615a] hover:text-[#023727]"
                >
                    <ArrowLeft size={16} aria-hidden="true" /> Back to products
                </Link>
                <form
                    onSubmit={submit}
                    className="space-y-6 rounded-xl border border-[#dce5de] bg-white p-5 shadow-sm sm:p-8"
                >
                    <div className="grid gap-5 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                            <label
                                htmlFor="title"
                                className="mb-2 block text-sm font-semibold"
                            >
                                Product title{' '}
                                <span className="text-[#a12b24]">*</span>
                            </label>
                            <input
                                id="title"
                                value={form.data.title}
                                onChange={(event) =>
                                    form.setData('title', event.target.value)
                                }
                                autoComplete="off"
                                required
                                maxLength={160}
                                placeholder="e.g. Denim & Hardware Lookbook"
                                className="w-full rounded-lg border border-[#c0c8c3] px-3.5 py-3 text-sm outline-none focus:border-[#023727] focus:ring-2 focus:ring-[#023727]/15"
                            />
                            {form.errors.title && (
                                <p className="mt-1.5 text-xs text-[#a12b24]">
                                    {form.errors.title}
                                </p>
                            )}
                        </div>
                        <div>
                            <label
                                htmlFor="code"
                                className="mb-2 block text-sm font-semibold"
                            >
                                Product code{' '}
                                <span className="text-[#a12b24]">*</span>
                            </label>
                            <input
                                id="code"
                                value={form.data.code}
                                onChange={(event) =>
                                    form.setData('code', event.target.value)
                                }
                                required
                                maxLength={64}
                                placeholder="CAT-2026-DNM"
                                className="w-full rounded-lg border border-[#c0c8c3] px-3.5 py-3 font-mono text-sm outline-none focus:border-[#023727] focus:ring-2 focus:ring-[#023727]/15"
                            />
                            {form.errors.code && (
                                <p className="mt-1.5 text-xs text-[#a12b24]">
                                    {form.errors.code}
                                </p>
                            )}
                        </div>
                        <div>
                            <label
                                htmlFor="category"
                                className="mb-2 block text-sm font-semibold"
                            >
                                Category{' '}
                                <span className="text-[#a12b24]">*</span>
                            </label>
                            <select
                                id="category"
                                value={form.data.category_id}
                                onChange={(event) =>
                                    form.setData(
                                        'category_id',
                                        Number(event.target.value),
                                    )
                                }
                                disabled={categories.length === 0}
                                required
                                className="w-full rounded-lg border border-[#c0c8c3] bg-white px-3.5 py-3 text-sm outline-none focus:border-[#023727] focus:ring-2 focus:ring-[#023727]/15"
                            >
                                {categories.map((category) => (
                                    <option
                                        key={category.id}
                                        value={category.id}
                                    >
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                            {categories.length === 0 && (
                                <Link
                                    href="/admin/product-categories"
                                    className="mt-2 inline-flex text-xs font-semibold text-[#023727] underline underline-offset-4"
                                >
                                    Add a category first
                                </Link>
                            )}
                            {form.errors.category_id && (
                                <p className="mt-1.5 text-xs text-[#a12b24]">
                                    {form.errors.category_id}
                                </p>
                            )}
                        </div>
                        <div className="sm:col-span-2">
                            <label
                                htmlFor="description"
                                className="mb-2 block text-sm font-semibold"
                            >
                                Short description
                            </label>
                            <textarea
                                id="description"
                                value={form.data.description}
                                onChange={(event) =>
                                    form.setData(
                                        'description',
                                        event.target.value,
                                    )
                                }
                                rows={4}
                                maxLength={2000}
                                placeholder="Tell customers what this product includes..."
                                className="w-full resize-y rounded-lg border border-[#c0c8c3] px-3.5 py-3 text-sm leading-6 outline-none focus:border-[#023727] focus:ring-2 focus:ring-[#023727]/15"
                            />
                            {form.errors.description && (
                                <p className="mt-1.5 text-xs text-[#a12b24]">
                                    {form.errors.description}
                                </p>
                            )}
                        </div>
                    </div>
                    <div>
                        <label
                            htmlFor="image"
                            className="mb-2 block text-sm font-semibold"
                        >
                            Product image (optional)
                        </label>
                        <input
                            id="image"
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={(event) =>
                                form.setData(
                                    'image',
                                    event.target.files?.[0] ?? null,
                                )
                            }
                            className="block w-full text-sm text-[#52615a] file:mr-4 file:rounded-md file:border-0 file:bg-[#e6eee8] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#023727] hover:file:bg-[#dce5de]"
                        />
                        <p className="mt-1.5 text-xs text-[#65716b]">
                            JPG, PNG, or WebP · maximum 5 MB
                            {product
                                ? ' · leave blank to keep the current image'
                                : ''}
                        </p>
                        {product?.image_url && (
                            <img
                                src={product.image_url}
                                alt={`${product.title} current`}
                                className="mt-3 size-24 rounded-lg border border-[#dce5de] object-cover"
                            />
                        )}
                        {form.errors.image && (
                            <p className="mt-1.5 text-xs text-[#a12b24]">
                                {form.errors.image}
                            </p>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="pdf"
                            className="mb-2 block text-sm font-semibold"
                        >
                            Product PDF{' '}
                            {!product && (
                                <span className="text-[#a12b24]">*</span>
                            )}
                        </label>
                        <label
                            htmlFor="pdf"
                            className="flex cursor-pointer flex-col items-center rounded-xl border border-dashed border-[#aab7af] bg-[#f7f8f5] px-5 py-7 text-center transition hover:border-[#023727] hover:bg-[#f3f4f1]"
                        >
                            <span className="flex size-11 items-center justify-center rounded-full bg-white text-[#023727] shadow-sm">
                                <FileUp size={21} aria-hidden="true" />
                            </span>
                            <span className="mt-3 text-sm font-bold">
                                {form.data.pdf?.name ?? 'Choose a PDF file'}
                            </span>
                            <span className="mt-1 text-xs text-[#65716b]">
                                PDF only · maximum 10 MB{' '}
                                {product
                                    ? '· leave blank to keep current file'
                                    : ''}
                            </span>
                            <input
                                id="pdf"
                                type="file"
                                accept="application/pdf,.pdf"
                                required={!product}
                                onChange={(event) =>
                                    form.setData(
                                        'pdf',
                                        event.target.files?.[0] ?? null,
                                    )
                                }
                                className="sr-only"
                            />
                        </label>
                        {form.errors.pdf && (
                            <p className="mt-1.5 text-xs text-[#a12b24]">
                                {form.errors.pdf}
                            </p>
                        )}
                        {product && (
                            <a
                                href={product.pdf_url}
                                className="mt-3 inline-flex text-xs font-semibold text-[#023727] underline underline-offset-4"
                            >
                                View currently uploaded PDF
                            </a>
                        )}
                    </div>
                    <div className="flex flex-col-reverse gap-3 border-t border-[#e7e8e5] pt-5 sm:flex-row sm:justify-end">
                        <Link
                            href="/admin/products"
                            className="inline-flex items-center justify-center rounded-lg border border-[#c0c8c3] px-5 py-3 text-sm font-bold text-[#52615a] hover:bg-[#f7f8f5]"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={form.processing}
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#023727] px-5 py-3 text-sm font-bold text-white hover:bg-[#1f4e3d] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {form.processing && (
                                <LoaderCircle
                                    size={16}
                                    className="animate-spin"
                                    aria-hidden="true"
                                />
                            )}
                            {product ? 'Save changes' : 'Create product'}
                        </button>
                    </div>
                </form>
            </div>
        </ProductAdminLayout>
    );
}
