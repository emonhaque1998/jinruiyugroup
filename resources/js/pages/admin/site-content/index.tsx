import { Head, Link, useForm } from '@inertiajs/react';
import { FileImage, LoaderCircle, RotateCcw, Save, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import { dashboard } from '@/routes';

type ContentField = {
    key: string;
    label: string;
    type: 'text' | 'color' | 'image';
    value: string | null;
    customized: boolean;
    url?: string;
};

type ContentGroup = {
    title: string;
    fields: ContentField[];
};

type Props = {
    groups: ContentGroup[];
    editableContent: Record<string, string>;
};

function ImageField({ field }: { field: ContentField }) {
    const form = useForm<{ image: File | null }>({ image: null });
    const input = useRef<HTMLInputElement>(null);

    function upload() {
        form.post(`/admin/site-content/${field.key}/image`, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                if (input.current) {
                    input.current.value = '';
                }
            },
        });
    }

    function restoreDefault() {
        form.delete(`/admin/site-content/${field.key}/image`, {
            preserveScroll: true,
        });
    }

    return (
        <div className="rounded-lg border border-sidebar-border/70 p-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h3 className="text-sm font-semibold">{field.label}</h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                        JPG, PNG, or WebP; maximum 5 MB.
                    </p>
                </div>
                {field.url ? (
                    <img
                        src={field.url}
                        alt={`${field.label} preview`}
                        className="h-20 max-w-36 rounded-md border border-sidebar-border/70 object-contain"
                    />
                ) : (
                    <span className="flex h-20 w-28 items-center justify-center rounded-md bg-muted text-muted-foreground">
                        <FileImage size={24} aria-hidden="true" />
                    </span>
                )}
            </div>
            <div className="mt-4 flex flex-wrap items-end gap-3">
                <div className="min-w-60 flex-1">
                    <label
                        htmlFor={`image-${field.key}`}
                        className="mb-1.5 block text-xs font-medium"
                    >
                        Choose replacement image
                    </label>
                    <input
                        ref={input}
                        id={`image-${field.key}`}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        required
                        onChange={(event) =>
                            form.setData(
                                'image',
                                event.target.files?.[0] ?? null,
                            )
                        }
                        className="block w-full text-sm file:mr-3 file:rounded-md file:border-0 file:bg-muted file:px-3 file:py-2 file:text-xs file:font-semibold"
                    />
                    {form.errors.image && (
                        <p className="mt-1 text-xs text-destructive">
                            {form.errors.image}
                        </p>
                    )}
                </div>
                <button
                    type="button"
                    onClick={upload}
                    disabled={form.processing || !form.data.image}
                    className="inline-flex items-center gap-2 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {form.processing ? (
                        <LoaderCircle size={15} className="animate-spin" />
                    ) : (
                        <Upload size={15} />
                    )}
                    Upload
                </button>
                {field.customized && (
                    <button
                        type="button"
                        onClick={restoreDefault}
                        disabled={form.processing}
                        className="inline-flex items-center gap-2 rounded-md border border-input px-3 py-2 text-sm font-medium hover:bg-muted disabled:opacity-60"
                    >
                        <RotateCcw size={15} />
                        Restore default
                    </button>
                )}
            </div>
        </div>
    );
}

export default function SiteContentEditor({ groups, editableContent }: Props) {
    const form = useForm({ content: editableContent });
    const [savedGroup, setSavedGroup] = useState<string | null>(null);

    function save(group: ContentGroup) {
        const keys = group.fields
            .filter((field) => field.type === 'text' || field.type === 'color')
            .map((field) => field.key);

        setSavedGroup(null);
        form.transform((data) => ({
            content: Object.fromEntries(
                keys.map((key) => [key, data.content[key]]),
            ),
        }));
        form.patch('/admin/site-content', {
            preserveScroll: true,
            onSuccess: () => setSavedGroup(group.title),
            onFinish: () => form.transform((data) => data),
        });
    }

    return (
        <>
            <Head title="Website content" />
            <div className="flex flex-1 flex-col gap-5 p-4">
                <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Website content
                        </h1>
                        <p className="mt-1 max-w-2xl text-sm text-muted-foreground">
                            Edit public page text and replace the website’s
                            static images. Product and category records remain
                            in their existing managers.
                        </p>
                    </div>
                    <Link
                        href={dashboard()}
                        className="text-sm font-medium text-primary underline underline-offset-4"
                    >
                        Back to dashboard
                    </Link>
                </div>

                <div className="space-y-4">
                    {groups.map((group, groupIndex) => {
                        const textFields = group.fields.filter(
                            (field) => field.type === 'text',
                        );
                        const colorFields = group.fields.filter(
                            (field) => field.type === 'color',
                        );
                        const imageFields = group.fields.filter(
                            (field) => field.type === 'image',
                        );

                        return (
                            <details
                                key={group.title}
                                id={
                                    group.title === 'Theme colors'
                                        ? 'theme-colors'
                                        : undefined
                                }
                                open={
                                    groupIndex === 0 ||
                                    group.title === 'Theme colors'
                                }
                                className="rounded-xl border border-sidebar-border/70 bg-background shadow-sm"
                            >
                                <summary className="cursor-pointer px-5 py-4 text-base font-semibold">
                                    {group.title}
                                </summary>
                                <div className="space-y-5 border-t border-sidebar-border/70 p-5">
                                    {textFields.length > 0 && (
                                        <div className="grid gap-4 md:grid-cols-2">
                                            {textFields.map((field) => (
                                                <label
                                                    key={field.key}
                                                    htmlFor={field.key}
                                                    className="block"
                                                >
                                                    <span className="mb-1.5 block text-sm font-medium">
                                                        {field.label}
                                                    </span>
                                                    <textarea
                                                        id={field.key}
                                                        rows={
                                                            (form.data.content[
                                                                field.key
                                                            ]?.length ?? 0) > 90
                                                                ? 4
                                                                : 2
                                                        }
                                                        value={
                                                            form.data.content[
                                                                field.key
                                                            ] ?? ''
                                                        }
                                                        onChange={(event) =>
                                                            form.setData(
                                                                'content',
                                                                {
                                                                    ...form.data
                                                                        .content,
                                                                    [field.key]:
                                                                        event
                                                                            .target
                                                                            .value,
                                                                },
                                                            )
                                                        }
                                                        className="w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
                                                    />
                                                    {form.errors[
                                                        `content.${field.key}`
                                                    ] && (
                                                        <span className="mt-1 block text-xs text-destructive">
                                                            {
                                                                form.errors[
                                                                    `content.${field.key}`
                                                                ]
                                                            }
                                                        </span>
                                                    )}
                                                </label>
                                            ))}
                                        </div>
                                    )}
                                    {colorFields.length > 0 && (
                                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                            {colorFields.map((field) => (
                                                <div
                                                    key={field.key}
                                                    className="rounded-lg border border-sidebar-border/70 p-4"
                                                >
                                                    <label
                                                        htmlFor={`color-${field.key}`}
                                                        className="mb-3 block text-sm font-medium"
                                                    >
                                                        {field.label}
                                                    </label>
                                                    <p className="mb-3 text-xs text-muted-foreground">
                                                        Pick a color or enter a
                                                        6-digit hex value.
                                                    </p>
                                                    <div className="flex items-center gap-3">
                                                        <input
                                                            id={`color-${field.key}`}
                                                            type="color"
                                                            value={
                                                                form.data
                                                                    .content[
                                                                    field.key
                                                                ]
                                                            }
                                                            onChange={(event) =>
                                                                form.setData(
                                                                    'content',
                                                                    {
                                                                        ...form
                                                                            .data
                                                                            .content,
                                                                        [field.key]:
                                                                            event
                                                                                .target
                                                                                .value,
                                                                    },
                                                                )
                                                            }
                                                            className="h-11 w-14 cursor-pointer rounded-md border border-input bg-background p-1"
                                                        />
                                                        <input
                                                            type="text"
                                                            aria-label={`${field.label} hex value`}
                                                            value={
                                                                form.data
                                                                    .content[
                                                                    field.key
                                                                ]
                                                            }
                                                            maxLength={7}
                                                            onChange={(event) =>
                                                                form.setData(
                                                                    'content',
                                                                    {
                                                                        ...form
                                                                            .data
                                                                            .content,
                                                                        [field.key]:
                                                                            event
                                                                                .target
                                                                                .value,
                                                                    },
                                                                )
                                                            }
                                                            className="w-28 rounded-md border border-input bg-background px-3 py-2 font-mono text-sm uppercase"
                                                        />
                                                    </div>
                                                    {form.errors[
                                                        `content.${field.key}`
                                                    ] && (
                                                        <p className="mt-2 text-xs text-destructive">
                                                            {
                                                                form.errors[
                                                                    `content.${field.key}`
                                                                ]
                                                            }
                                                        </p>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                    {group.title === 'Theme colors' && (
                                        <section
                                            aria-label="Website color preview"
                                            className="rounded-lg border p-4"
                                            style={{
                                                backgroundColor:
                                                    form.data.content
                                                        .theme_background,
                                                borderColor:
                                                    form.data.content
                                                        .theme_border,
                                            }}
                                        >
                                            <div
                                                className="rounded-md p-4"
                                                style={{
                                                    backgroundColor:
                                                        form.data.content
                                                            .theme_surface,
                                                }}
                                            >
                                                <h3
                                                    className="font-semibold"
                                                    style={{
                                                        color: form.data.content
                                                            .theme_heading,
                                                    }}
                                                >
                                                    Website color preview
                                                </h3>
                                                <p
                                                    className="mt-1 text-sm"
                                                    style={{
                                                        color: form.data.content
                                                            .theme_text,
                                                    }}
                                                >
                                                    Preview of the selected
                                                    background, text, and brand
                                                    colors.
                                                </p>
                                                <div className="mt-3 flex flex-wrap items-center gap-3">
                                                    <button
                                                        type="button"
                                                        className="rounded-md px-3 py-2 text-sm font-semibold"
                                                        style={{
                                                            backgroundColor:
                                                                form.data
                                                                    .content
                                                                    .theme_primary,
                                                            color: form.data
                                                                .content
                                                                .theme_primary_foreground,
                                                        }}
                                                    >
                                                        Primary button
                                                    </button>
                                                    <span
                                                        className="text-sm font-semibold"
                                                        style={{
                                                            color: form.data
                                                                .content
                                                                .theme_accent,
                                                        }}
                                                    >
                                                        Accent text
                                                    </span>
                                                </div>
                                            </div>
                                        </section>
                                    )}
                                    {imageFields.length > 0 && (
                                        <div className="space-y-3">
                                            {imageFields.map((field) => (
                                                <ImageField
                                                    key={field.key}
                                                    field={field}
                                                />
                                            ))}
                                        </div>
                                    )}
                                    <div className="flex flex-wrap items-center gap-3">
                                        <button
                                            type="button"
                                            onClick={() => save(group)}
                                            disabled={form.processing}
                                            className="inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                            {form.processing ? (
                                                <LoaderCircle
                                                    size={16}
                                                    className="animate-spin"
                                                />
                                            ) : (
                                                <Save size={16} />
                                            )}
                                            Save {group.title}
                                        </button>
                                        {savedGroup === group.title &&
                                            form.recentlySuccessful && (
                                                <span className="text-sm text-muted-foreground">
                                                    Saved.
                                                </span>
                                            )}
                                        {form.errors.content && (
                                            <span className="text-sm text-destructive">
                                                {form.errors.content}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </details>
                        );
                    })}
                </div>
            </div>
        </>
    );
}

SiteContentEditor.layout = {
    breadcrumbs: [
        { title: 'Dashboard', href: dashboard() },
        { title: 'Website content', href: '/admin/site-content' },
    ],
};
