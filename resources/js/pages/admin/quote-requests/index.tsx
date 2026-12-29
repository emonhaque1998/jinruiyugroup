import { Head, Link, useForm } from '@inertiajs/react';
import { Check, Clock3, Mail, MapPin, Package } from 'lucide-react';
import { dashboard } from '@/routes';

type QuoteRequest = {
    id: number;
    product_title: string;
    product_code: string;
    contact_name: string;
    company: string;
    business_email: string;
    sample_quantity: string;
    shipping_address: string;
    reviewed_at: string | null;
    created_at: string | null;
};

type Props = {
    requests: QuoteRequest[];
};

function QuoteRequestCard({ quoteRequest }: { quoteRequest: QuoteRequest }) {
    const form = useForm({
        reviewed: quoteRequest.reviewed_at !== null,
    });

    function toggleReview() {
        form.patch(`/admin/quote-requests/${quoteRequest.id}/review`, {
            preserveScroll: true,
        });
    }

    return (
        <article className="rounded-xl border border-sidebar-border/70 bg-background p-4 shadow-sm sm:p-5 dark:border-sidebar-border">
            <div className="flex flex-col gap-3 border-b border-sidebar-border/60 pb-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-semibold">
                            {quoteRequest.product_title}
                        </h2>
                        <span className="rounded-full bg-muted px-2.5 py-1 font-mono text-[11px] text-muted-foreground">
                            {quoteRequest.product_code}
                        </span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                        {quoteRequest.sample_quantity}
                    </p>
                </div>
                <span
                    className={`inline-flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        quoteRequest.reviewed_at
                            ? 'bg-[#e6eee8] text-[#1f6e4a]'
                            : 'bg-[#ffeee2] text-[#6b3b00]'
                    }`}
                >
                    {quoteRequest.reviewed_at ? (
                        <Check size={13} aria-hidden="true" />
                    ) : (
                        <Clock3 size={13} aria-hidden="true" />
                    )}
                    {quoteRequest.reviewed_at ? 'Reviewed' : 'New'}
                </span>
            </div>

            <div className="grid gap-5 pt-4 sm:grid-cols-2">
                <div className="space-y-3">
                    <div>
                        <p className="text-xs text-muted-foreground">Contact</p>
                        <p className="mt-0.5 text-sm font-medium">
                            {quoteRequest.contact_name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                            {quoteRequest.company}
                        </p>
                    </div>
                    <a
                        href={`mailto:${quoteRequest.business_email}`}
                        className="inline-flex items-center gap-2 text-sm font-medium break-all text-primary hover:underline"
                    >
                        <Mail size={15} aria-hidden="true" />
                        {quoteRequest.business_email}
                    </a>
                </div>

                <div>
                    <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin size={14} aria-hidden="true" />
                        Shipping address &amp; notes
                    </p>
                    <p className="mt-1 text-sm leading-6 whitespace-pre-wrap">
                        {quoteRequest.shipping_address}
                    </p>
                </div>
            </div>

            <div className="mt-4 flex flex-col gap-3 border-t border-sidebar-border/60 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Package size={14} aria-hidden="true" />
                    Submitted{' '}
                    {quoteRequest.created_at
                        ? new Intl.DateTimeFormat(undefined, {
                              dateStyle: 'medium',
                              timeStyle: 'short',
                          }).format(new Date(quoteRequest.created_at))
                        : '—'}
                </p>
                <button
                    type="button"
                    onClick={toggleReview}
                    disabled={form.processing}
                    className="inline-flex min-h-10 items-center justify-center rounded-md border border-input px-3 py-2 text-sm font-semibold transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {form.processing
                        ? 'Saving...'
                        : quoteRequest.reviewed_at
                          ? 'Mark as new'
                          : 'Mark reviewed'}
                </button>
            </div>
        </article>
    );
}

export default function QuoteRequestsIndex({ requests }: Props) {
    return (
        <>
            <Head title="Quote requests" />
            <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
                <div>
                    <p className="text-sm font-medium text-muted-foreground">
                        Store management
                    </p>
                    <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                        Quote requests
                    </h1>
                    <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                        Review product sample requests submitted from the
                        storefront.
                    </p>
                </div>

                <section className="space-y-3">
                    <p className="text-sm font-medium text-muted-foreground">
                        {requests.length}{' '}
                        {requests.length === 1
                            ? 'request submitted'
                            : 'requests submitted'}
                    </p>
                    {requests.length > 0 ? (
                        requests.map((quoteRequest) => (
                            <QuoteRequestCard
                                key={quoteRequest.id}
                                quoteRequest={quoteRequest}
                            />
                        ))
                    ) : (
                        <div className="rounded-xl border border-dashed border-sidebar-border/70 bg-background px-6 py-14 text-center">
                            <Package
                                className="mx-auto text-muted-foreground"
                                size={34}
                                aria-hidden="true"
                            />
                            <h2 className="mt-4 font-semibold">
                                No quote requests yet
                            </h2>
                            <p className="mt-2 text-sm text-muted-foreground">
                                New sample requests from your storefront will
                                appear here.
                            </p>
                            <Link
                                href="/request-a-quote"
                                className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline"
                            >
                                View request form
                            </Link>
                        </div>
                    )}
                </section>
            </div>
        </>
    );
}

QuoteRequestsIndex.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
        {
            title: 'Quote requests',
            href: '/admin/quote-requests',
        },
    ],
};
