import { Link, router } from '@inertiajs/react';
import { FileText, Pencil, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import ProductAdminLayout from '@/components/product-admin-layout';

type Product = {
    id: number;
    title: string;
    code: string;
    category: string;
    description: string | null;
    pdf_url: string;
    image_url: string | null;
    created_at: string | null;
};

type Props = {
    products: Product[];
};

export default function ProductAdminIndex({ products }: Props) {
    const [query, setQuery] = useState('');
    const filtered = useMemo(() => {
        const search = query.trim().toLowerCase();

        return products.filter((product) =>
            [product.title, product.code, product.category]
                .join(' ')
                .toLowerCase()
                .includes(search),
        );
    }, [products, query]);

    function removeProduct(product: Product) {
        if (window.confirm(`Delete "${product.title}" and its PDF?`)) {
            router.delete(`/admin/products/${product.id}`);
        }
    }

    return (
        <ProductAdminLayout
            title="Products"
            description="Add and maintain the product cards shown on your storefront. Each entry has one downloadable PDF and an optional category image."
        >
            <section className="overflow-hidden rounded-xl border border-[#dce5de] bg-white shadow-sm">
                <div className="flex flex-col gap-4 border-b border-[#e7e8e5] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
                    <div>
                        <p className="text-sm font-bold">
                            {products.length}{' '}
                            {products.length === 1 ? 'product' : 'products'}
                        </p>
                        <p className="mt-1 text-xs text-[#65716b]">
                            Search and manage your product library
                        </p>
                    </div>
                    <label className="relative block w-full sm:max-w-xs">
                        <Search
                            size={16}
                            aria-hidden="true"
                            className="absolute top-1/2 left-3 -translate-y-1/2 text-[#7b8780]"
                        />
                        <input
                            type="search"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Search products..."
                            className="w-full rounded-lg border border-[#c0c8c3] py-2.5 pr-3 pl-9 text-sm outline-none focus:border-[#023727] focus:ring-2 focus:ring-[#023727]/15"
                        />
                    </label>
                </div>

                {filtered.length > 0 ? (
                    <>
                        <div className="hidden overflow-x-auto lg:block">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-[#f7f8f5] text-xs tracking-wide text-[#65716b] uppercase">
                                    <tr>
                                        <th className="px-6 py-3 font-bold">
                                            Product
                                        </th>
                                        <th className="px-6 py-3 font-bold">
                                            Image
                                        </th>
                                        <th className="px-6 py-3 font-bold">
                                            Category
                                        </th>
                                        <th className="px-6 py-3 font-bold">
                                            PDF
                                        </th>
                                        <th className="px-6 py-3 font-bold">
                                            Added
                                        </th>
                                        <th className="px-6 py-3 text-right font-bold">
                                            Actions
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[#e7e8e5]">
                                    {filtered.map((product) => (
                                        <tr
                                            key={product.id}
                                            className="hover:bg-[#fbfcfa]"
                                        >
                                            <td className="px-6 py-4">
                                                <p className="font-semibold">
                                                    {product.title}
                                                </p>
                                                <p className="mt-1 font-mono text-xs text-[#65716b]">
                                                    {product.code}
                                                </p>
                                            </td>
                                            <td className="px-6 py-4">
                                                {product.image_url ? (
                                                    <img
                                                        src={product.image_url}
                                                        alt={product.title}
                                                        className="size-14 rounded-md object-cover"
                                                    />
                                                ) : (
                                                    <span className="text-xs text-[#65716b]">
                                                        No image
                                                    </span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4 text-[#52615a]">
                                                {product.category}
                                            </td>
                                            <td className="px-6 py-4">
                                                <a
                                                    href={product.pdf_url}
                                                    className="inline-flex items-center gap-2 font-medium text-[#023727] hover:underline"
                                                >
                                                    <FileText
                                                        size={16}
                                                        aria-hidden="true"
                                                    />{' '}
                                                    View PDF
                                                </a>
                                            </td>
                                            <td className="px-6 py-4 text-[#65716b]">
                                                {product.created_at || '—'}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex justify-end gap-2">
                                                    <Link
                                                        href={`/admin/products/${product.id}/edit`}
                                                        className="inline-flex items-center gap-1.5 rounded-md border border-[#c0c8c3] px-3 py-2 text-xs font-bold hover:bg-[#f3f4f1]"
                                                    >
                                                        <Pencil
                                                            size={14}
                                                            aria-hidden="true"
                                                        />{' '}
                                                        Edit
                                                    </Link>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removeProduct(
                                                                product,
                                                            )
                                                        }
                                                        className="inline-flex items-center gap-1.5 rounded-md border border-[#e4c4c0] px-3 py-2 text-xs font-bold text-[#a12b24] hover:bg-[#fff4f2]"
                                                    >
                                                        <Trash2
                                                            size={14}
                                                            aria-hidden="true"
                                                        />{' '}
                                                        Delete
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="divide-y divide-[#e7e8e5] lg:hidden">
                            {filtered.map((product) => (
                                <article
                                    key={product.id}
                                    className="p-4 sm:p-5"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <h2 className="font-semibold">
                                                {product.title}
                                            </h2>
                                            <p className="mt-1 font-mono text-xs text-[#65716b]">
                                                {product.code}
                                            </p>
                                        </div>
                                        {product.image_url && (
                                            <img
                                                src={product.image_url}
                                                alt={product.title}
                                                className="size-16 shrink-0 rounded-md object-cover"
                                            />
                                        )}
                                        <span className="shrink-0 rounded-full bg-[#ffeee2] px-2.5 py-1 text-[10px] font-bold text-[#6b3b00]">
                                            {product.category}
                                        </span>
                                    </div>
                                    <a
                                        href={product.pdf_url}
                                        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#023727]"
                                    >
                                        <FileText
                                            size={16}
                                            aria-hidden="true"
                                        />{' '}
                                        View PDF
                                    </a>
                                    <div className="mt-4 flex gap-2 border-t border-[#e7e8e5] pt-3">
                                        <Link
                                            href={`/admin/products/${product.id}/edit`}
                                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-[#c0c8c3] px-3 py-2 text-sm font-bold"
                                        >
                                            <Pencil
                                                size={15}
                                                aria-hidden="true"
                                            />{' '}
                                            Edit
                                        </Link>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeProduct(product)
                                            }
                                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-[#e4c4c0] px-3 py-2 text-sm font-bold text-[#a12b24]"
                                        >
                                            <Trash2
                                                size={15}
                                                aria-hidden="true"
                                            />{' '}
                                            Delete
                                        </button>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </>
                ) : (
                    <div className="px-6 py-14 text-center">
                        <FileText
                            className="mx-auto text-[#8e9a92]"
                            size={34}
                            aria-hidden="true"
                        />
                        <h2 className="mt-4 font-display text-xl font-semibold">
                            {products.length
                                ? 'No matching products'
                                : 'No products yet'}
                        </h2>
                        <p className="mt-2 text-sm text-[#65716b]">
                            {products.length
                                ? 'Try a different search term.'
                                : 'Add your first product, upload its PDF, and include an optional image.'}
                        </p>
                        {!products.length && (
                            <Link
                                href="/admin/products/create"
                                className="mt-5 inline-flex rounded-lg bg-[#023727] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1f4e3d]"
                            >
                                Add first product
                            </Link>
                        )}
                    </div>
                )}
            </section>
        </ProductAdminLayout>
    );
}
