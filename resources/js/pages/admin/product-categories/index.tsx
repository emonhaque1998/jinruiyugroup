import { router, useForm } from '@inertiajs/react';
import { LoaderCircle } from 'lucide-react';
import type { FormEvent } from 'react';
import { useRef, useState } from 'react';
import ProductAdminLayout from '@/components/product-admin-layout';

type Category = {
    id: number;
    name: string;
    products_count: number;
    image_url: string | null;
};

function CategoryRow({ category }: { category: Category }) {
    const form = useForm<{ name: string; image: File | null }>({
        name: category.name,
        image: null,
    });
    const imageInput = useRef<HTMLInputElement>(null);
    const [deleteError, setDeleteError] = useState<string | null>(null);

    function update(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.put(`/admin/product-categories/${category.id}`, {
            preserveScroll: true,
            forceFormData: true,
            onSuccess: () => {
                form.reset('image');
                if (imageInput.current) {
                    imageInput.current.value = '';
                }
            },
        });
    }


    function remove() {
        if (!window.confirm(`Delete the "${category.name}" category?`)) {
            return;
        }

        setDeleteError(null);
        router.delete(`/admin/product-categories/${category.id}`, {
            preserveScroll: true,
            onError: (errors) =>
                setDeleteError(
                    errors.category ?? 'This category could not be deleted.',
                ),
        });
    }

    return (
        <tr className="border-b border-[#e7e8e5] last:border-0">
            <td className="px-4 py-4 sm:px-6">
                <form onSubmit={update} className="space-y-2">
                    <input
                        aria-label={`Category name for ${category.name}`}
                        value={form.data.name}
                        onChange={(event) =>
                            form.setData('name', event.target.value)
                        }
                        required
                        maxLength={80}
                        className="min-w-0 flex-1 rounded-md border border-[#c0c8c3] px-3 py-2 text-sm outline-none focus:border-[#023727] focus:ring-2 focus:ring-[#023727]/15"
                    />
                    {category.image_url && (
                        <img
                            src={category.image_url}
                            alt={`${category.name} category`}
                            className="size-14 rounded-md border border-[#dce5de] object-cover"
                        />
                    )}
                    <label className="block text-xs font-semibold text-[#52615a]">
                        {category.image_url
                            ? 'Replace category image'
                            : 'Add category image'}
                        <input
                            ref={imageInput}
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={(event) =>
                                form.setData(
                                    'image',
                                    event.target.files?.[0] ?? null,
                                )
                            }
                            className="mt-1 block w-full text-xs file:mr-3 file:rounded-md file:border-0 file:bg-[#e6eee8] file:px-3 file:py-1.5 file:text-xs file:font-semibold"
                        />
                    </label>
                    <p className="text-xs text-[#65716b]">
                        JPG, PNG, or WebP · maximum 5 MB
                    </p>
                    {form.errors.image && (
                        <p className="text-xs text-[#a12b24]">
                            {form.errors.image}
                        </p>
                    )}
                    <button
                        type="submit"
                        disabled={
                            form.processing ||
                            !form.data.name.trim() ||
                            (form.data.name === category.name &&
                                !form.data.image)
                        }
                        className="rounded-md border border-[#c0c8c3] px-3 py-2 text-xs font-bold hover:bg-[#f3f4f1] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        Save
                    </button>
                </form>
                {form.errors.name && (
                    <p className="mt-1.5 text-xs text-[#a12b24]">
                        {form.errors.name}
                    </p>
                )}
            </td>
            <td className="px-4 py-4 text-sm text-[#52615a] sm:px-6">
                {category.products_count}
            </td>
            <td className="px-4 py-4 text-right sm:px-6">
                {category.products_count === 0 ? (
                    <button
                        type="button"
                        onClick={remove}
                        className="rounded-md border border-[#e4c4c0] px-3 py-2 text-xs font-bold text-[#a12b24] hover:bg-[#fff4f2]"
                    >
                        Delete
                    </button>
                ) : (
                    <span className="text-xs text-[#65716b]">
                        Move products before deleting
                    </span>
                )}
                {deleteError && (
                    <p role="alert" className="mt-1 text-xs text-[#a12b24]">
                        {deleteError}
                    </p>
                )}
            </td>
        </tr>
    );
}

export default function ProductCategoriesIndex({
    categories,
}: {
    categories: Category[];
}) {
    const form = useForm<{ name: string; image: File | null }>({
        name: '',
        image: null,
    });
    const imageInput = useRef<HTMLInputElement>(null);
    function create(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/admin/product-categories', {
            preserveScroll: true,
            forceFormData: true,
            onSuccess: () => {
                form.reset();
                if (imageInput.current) {
                    imageInput.current.value = '';
                }
            },
        });
    }

    return (
        <ProductAdminLayout
            title="Product categories"
            description="Add and rename categories used by your products. Categories with assigned products must be emptied before they can be deleted."
            action={false}
        >
            <section className="mb-6 rounded-xl border border-[#dce5de] bg-white p-4 shadow-sm sm:p-6">
                <h2 className="font-display text-lg font-semibold">
                    Add a category
                </h2>
                <form onSubmit={create} className="mt-4 flex flex-col gap-3">
                    <div>
                        <input
                            aria-label="New category name"
                            value={form.data.name}
                            onChange={(event) =>
                                form.setData('name', event.target.value)
                            }
                            placeholder="e.g. Accessories"
                            required
                            maxLength={80}
                            className="w-full rounded-md border border-[#c0c8c3] px-3 py-2.5 text-sm outline-none focus:border-[#023727] focus:ring-2 focus:ring-[#023727]/15"
                        />
                        {form.errors.name && (
                            <p className="mt-1.5 text-xs text-[#a12b24]">
                                {form.errors.name}
                            </p>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="new-category-image"
                            className="mb-1.5 block text-sm font-semibold text-[#52615a]"
                        >
                            Category image (optional)
                        </label>
                        <input
                            ref={imageInput}
                            id="new-category-image"
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={(event) =>
                                form.setData(
                                    'image',
                                    event.target.files?.[0] ?? null,
                                )
                            }
                            className="block w-full text-sm file:mr-4 file:rounded-md file:border-0 file:bg-[#e6eee8] file:px-4 file:py-2 file:text-sm file:font-semibold file:text-[#023727]"
                        />
                        <p className="mt-1.5 text-xs text-[#65716b]">
                            JPG, PNG, or WebP · maximum 5 MB
                        </p>
                        {form.errors.image && (
                            <p className="mt-1.5 text-xs text-[#a12b24]">
                                {form.errors.image}
                            </p>
                        )}
                    </div>
                    <button
                        type="submit"
                        disabled={form.processing || !form.data.name.trim()}
                        className="rounded-md bg-[#023727] px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1f4e3d] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        Add category
                    </button>
                </form>
            </section>

            <section className="overflow-hidden rounded-xl border border-[#dce5de] bg-white shadow-sm">
                <div className="border-b border-[#e7e8e5] px-4 py-3 text-sm font-bold sm:px-6">
                    {categories.length}{' '}
                    {categories.length === 1 ? 'category' : 'categories'}
                </div>
                {categories.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[560px] text-left">
                            <thead className="bg-[#f7f8f5] text-xs tracking-wide text-[#65716b] uppercase">
                                <tr>
                                    <th className="px-4 py-3 font-bold sm:px-6">
                                        Category
                                    </th>
                                    <th className="px-4 py-3 font-bold sm:px-6">
                                        Products
                                    </th>
                                    <th className="px-4 py-3 text-right font-bold sm:px-6">
                                        Delete
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                {categories.map((category) => (
                                    <CategoryRow
                                        key={category.id}
                                        category={category}
                                    />
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <p className="px-6 py-10 text-center text-sm text-[#65716b]">
                        No categories yet. Add one before creating a product.
                    </p>
                )}
            </section>
        </ProductAdminLayout>
    );
}
