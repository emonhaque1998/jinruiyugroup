import { Head, Link, usePage } from '@inertiajs/react';
import { ArrowLeft, BookOpen, Plus, Tags } from 'lucide-react';
import type { PropsWithChildren } from 'react';
import AppLogoIcon from '@/components/app-logo-icon';
import { companyInfo } from '@/lib/company-info';

type Props = PropsWithChildren<{
    title: string;
    description: string;
    action?: boolean;
}>;

export default function ProductAdminLayout({
    title,
    description,
    action = true,
    children,
}: Props) {
    const { flash } = usePage().props;

    return (
        <div className="min-h-screen bg-[#f7f8f5] text-[#1a1c1b]">
            <Head title={`${title} · Product Admin`} />
            <header className="border-b border-[#dce5de] bg-white">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
                    <Link
                        href="/admin/products"
                        className="flex items-center gap-3"
                    >
                        <AppLogoIcon className="size-10 object-contain" />
                        <span>
                            <span className="block font-display text-lg leading-tight font-semibold">
                                {companyInfo.name.toUpperCase()}
                            </span>
                            <span className="block text-[10px] tracking-[0.16em] text-[#65716b]">
                                PRODUCT ADMIN
                            </span>
                        </span>
                    </Link>
                    <div className="flex items-center gap-2">
                        <Link
                            href="/admin/catalogs"
                            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#52615a] hover:bg-[#f3f4f1]"
                        >
                            <BookOpen size={16} aria-hidden="true" />
                            <span className="hidden sm:inline">Catalogs</span>
                        </Link>
                        <Link
                            href="/admin/product-categories"
                            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#52615a] hover:bg-[#f3f4f1]"
                        >
                            <Tags size={16} aria-hidden="true" />
                            <span className="hidden sm:inline">Categories</span>
                        </Link>
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-[#52615a] hover:bg-[#f3f4f1]"
                        >
                            <ArrowLeft size={16} aria-hidden="true" />
                            <span className="hidden sm:inline">
                                View storefront
                            </span>
                        </Link>
                        {action && (
                            <Link
                                href="/admin/products/create"
                                className="inline-flex items-center gap-2 rounded-lg bg-[#023727] px-3 py-2 text-sm font-semibold text-white hover:bg-[#1f4e3d]"
                            >
                                <Plus size={17} aria-hidden="true" />
                                <span className="hidden sm:inline">
                                    Add product
                                </span>
                                <span className="sm:hidden">Add</span>
                            </Link>
                        )}
                    </div>
                </div>
            </header>
            <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
                <div className="mb-7">
                    <p className="mb-2 text-xs font-bold tracking-[0.16em] text-[#8e4e00] uppercase">
                        Product library
                    </p>
                    <h1 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                        {title}
                    </h1>
                    <p className="mt-2 max-w-2xl text-sm leading-6 text-[#65716b] sm:text-base">
                        {description}
                    </p>
                </div>
                {flash.success && (
                    <div
                        role="status"
                        className="mb-6 rounded-lg border border-[#b9d8c8] bg-[#edf7f0] px-4 py-3 text-sm font-medium text-[#1f6e4a]"
                    >
                        {flash.success}
                    </div>
                )}
                {children}
            </main>
        </div>
    );
}
