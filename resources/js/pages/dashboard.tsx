import { Head, Link, useForm, usePage } from '@inertiajs/react';
import { FileUp, LoaderCircle } from 'lucide-react';
import type { FormEvent } from 'react';
import { PlaceholderPattern } from '@/components/ui/placeholder-pattern';
import { dashboard } from '@/routes';

type Props = {
    companyProfileAvailable: boolean;
    siteMaintenanceEnabled: boolean;
};

export default function Dashboard({
    companyProfileAvailable,
    siteMaintenanceEnabled,
}: Props) {
    const { auth } = usePage().props;
    const form = useForm<{ pdf: File | null }>({ pdf: null });
    const maintenanceForm = useForm({
        maintenance_mode: siteMaintenanceEnabled,
    });

    function uploadCompanyProfile(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/admin/company-profile', {
            forceFormData: true,
            onSuccess: () => form.reset(),
        });
    }

    function updateSiteAvailability() {
        maintenanceForm.transform(() => ({
            maintenance_mode: !siteMaintenanceEnabled,
        }));
        maintenanceForm.patch('/admin/site-maintenance');
    }


    return (
        <>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                {Boolean(auth.user.is_admin || auth.user.is_super_admin) && (
                    <section className="rounded-xl border border-sidebar-border/70 bg-background p-6 shadow-sm dark:border-sidebar-border">
                        <p className="text-sm font-semibold text-muted-foreground">
                            Store management
                        </p>
                        <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                            Products
                        </h1>
                        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                            Add new products, upload PDFs, or manage existing
                            entries. Edit and delete actions are available from
                            the product list.
                        </p>
                        <div className="mt-5 flex flex-wrap gap-3">
                            <Link
                                href="/admin/site-content"
                                className="inline-flex items-center rounded-md border border-input px-4 py-2.5 text-sm font-medium hover:bg-muted"
                            >
                                Edit website content
                            </Link>
                            <Link
                                href="/admin/site-content#theme-colors"
                                className="inline-flex items-center rounded-md border border-input px-4 py-2.5 text-sm font-medium hover:bg-muted"
                            >
                                Manage website colors
                            </Link>
                            <Link
                                href="/admin/products"
                                className="inline-flex items-center rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
                            >
                                Manage products
                            </Link>
                            <Link
                                href="/admin/products/create"
                                className="inline-flex items-center rounded-md border border-input px-4 py-2.5 text-sm font-medium hover:bg-muted"
                            >
                                Add product
                            </Link>
                            <Link
                                href="/admin/product-categories"
                                className="inline-flex items-center rounded-md border border-input px-4 py-2.5 text-sm font-medium hover:bg-muted"
                            >
                                Manage categories
                            </Link>
                            <Link
                                href="/admin/quote-requests"
                                className="inline-flex items-center rounded-md border border-input px-4 py-2.5 text-sm font-medium hover:bg-muted"
                            >
                                Review quote requests
                            </Link>
                            <Link
                                href="/admin/users"
                                className="inline-flex items-center rounded-md border border-input px-4 py-2.5 text-sm font-medium hover:bg-muted"
                            >
                                Manage user roles
                            </Link>
                        </div>
                        <form
                            onSubmit={uploadCompanyProfile}
                            className="mt-6 max-w-xl space-y-4 border-t border-sidebar-border/70 pt-6"
                        >
                            <div>
                                <h2 className="text-lg font-semibold">
                                    Company profile PDF
                                </h2>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    Upload or replace the PDF shown on the
                                    public company profile page.
                                    {companyProfileAvailable
                                        ? ' A profile PDF is currently available.'
                                        : ' No profile PDF has been uploaded yet.'}
                                </p>
                            </div>
                            <div>
                                <label
                                    htmlFor="company-profile-pdf"
                                    className="mb-2 block text-sm font-medium"
                                >
                                    Select PDF (maximum 10 MB)
                                </label>
                                <input
                                    id="company-profile-pdf"
                                    type="file"
                                    accept="application/pdf,.pdf"
                                    required
                                    onChange={(event) =>
                                        form.setData(
                                            'pdf',
                                            event.target.files?.[0] ?? null,
                                        )
                                    }
                                    className="block w-full text-sm file:mr-4 file:rounded-md file:border-0 file:bg-muted file:px-4 file:py-2 file:text-sm file:font-semibold"
                                />
                                {form.errors.pdf && (
                                    <p className="mt-1.5 text-sm text-destructive">
                                        {form.errors.pdf}
                                    </p>
                                )}
                            </div>
                            <button
                                type="submit"
                                disabled={form.processing || !form.data.pdf}
                                className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {form.processing ? (
                                    <LoaderCircle
                                        size={16}
                                        className="animate-spin"
                                        aria-hidden="true"
                                    />
                                ) : (
                                    <FileUp size={16} aria-hidden="true" />
                                )}
                                Upload company profile
                            </button>
                        </form>
                    </section>
                )}
                {Boolean(auth.user.is_super_admin) && (
                    <section className="rounded-xl border border-sidebar-border/70 bg-background p-6 shadow-sm dark:border-sidebar-border">
                        <h2 className="text-lg font-semibold">
                            Website availability
                        </h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {siteMaintenanceEnabled
                                ? 'The public website is currently down for visitors.'
                                : 'The public website is currently available.'}
                        </p>
                        {maintenanceForm.errors.maintenance_mode && (
                            <p className="mt-2 text-sm text-destructive">
                                {maintenanceForm.errors.maintenance_mode}
                            </p>
                        )}
                        <button
                            type="button"
                            onClick={updateSiteAvailability}
                            disabled={maintenanceForm.processing}
                            className="mt-4 inline-flex items-center rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {maintenanceForm.processing
                                ? 'Saving...'
                                : siteMaintenanceEnabled
                                  ? 'Bring website online'
                                  : 'Take website down'}
                        </button>
                    </section>
                )}
                {!auth.user.is_admin && !auth.user.is_super_admin && (
                    <>
                        <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                            <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                                <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                            </div>
                            <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                                <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                            </div>
                            <div className="relative aspect-video overflow-hidden rounded-xl border border-sidebar-border/70 dark:border-sidebar-border">
                                <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                            </div>
                        </div>
                        <div className="relative min-h-[100vh] flex-1 overflow-hidden rounded-xl border border-sidebar-border/70 md:min-h-min dark:border-sidebar-border">
                            <PlaceholderPattern className="absolute inset-0 size-full stroke-neutral-900/20 dark:stroke-neutral-100/20" />
                        </div>
                    </>
                )}
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
