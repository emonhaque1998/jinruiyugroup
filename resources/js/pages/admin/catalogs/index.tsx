import { router, useForm } from '@inertiajs/react';
import { FileText, Pencil, Trash2, UploadCloud } from 'lucide-react';
import type { DragEvent, FormEvent, KeyboardEvent, RefObject } from 'react';
import { useRef, useState } from 'react';
import ProductAdminLayout from '@/components/product-admin-layout';

type Catalog = {
    id: number;
    name: string;
    pdf_url: string;
    created_at: string | null;
};

type PdfDropzoneProps = {
    file: File | null;
    inputRef: RefObject<HTMLInputElement | null>;
    onFile: (file: File | null) => void;
    required?: boolean;
    error?: string;
    edit?: boolean;
};

function PdfDropzone({
    file,
    inputRef,
    onFile,
    required = false,
    error,
    edit = false,
}: PdfDropzoneProps) {
    const [dragging, setDragging] = useState(false);
    const [localError, setLocalError] = useState<string | null>(null);

    function selectFile(selectedFile?: File) {
        if (!selectedFile) {
            onFile(null);
            return;
        }

        const isPdf =
            selectedFile.type === 'application/pdf' ||
            selectedFile.name.toLowerCase().endsWith('.pdf');
        if (!isPdf) {
            setLocalError('Only PDF files are allowed.');
            onFile(null);
            return;
        }
        if (selectedFile.size > 10 * 1024 * 1024) {
            setLocalError('The PDF must not be larger than 10 MB.');
            onFile(null);
            return;
        }

        setLocalError(null);
        onFile(selectedFile);
    }

    function onDrop(event: DragEvent<HTMLDivElement>) {
        event.preventDefault();
        setDragging(false);
        selectFile(event.dataTransfer.files?.[0]);
    }

    function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            inputRef.current?.click();
        }
    }

    return (
        <div>
            <input
                ref={inputRef}
                type="file"
                accept="application/pdf,.pdf"
                required={required}
                onChange={(event) => selectFile(event.target.files?.[0])}
                className="hidden"
            />
            <div
                role="button"
                tabIndex={0}
                onClick={() => inputRef.current?.click()}
                onKeyDown={onKeyDown}
                onDragEnter={(event) => {
                    event.preventDefault();
                    setDragging(true);
                }}
                onDragOver={(event) => {
                    event.preventDefault();
                    setDragging(true);
                }}
                onDragLeave={(event) => {
                    event.preventDefault();
                    setDragging(false);
                }}
                onDrop={onDrop}
                className={`flex min-h-36 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed px-4 py-6 text-center transition ${
                    dragging
                        ? 'border-[#023727] bg-[#e6eee8]'
                        : 'border-[#b8c3bd] bg-[#f8faf8] hover:border-[#023727] hover:bg-[#f3f7f4]'
                }`}
            >
                <UploadCloud
                    size={30}
                    aria-hidden="true"
                    className="mb-3 text-[#023727]"
                />
                <p className="text-sm font-bold text-[#023727]">
                    Drag & drop your PDF here
                </p>
                <p className="mt-1 text-xs text-[#65716b]">
                    or click to browse · PDF only · maximum 10 MB
                </p>
                {file && (
                    <p className="mt-3 max-w-full truncate rounded-md bg-[#e6eee8] px-3 py-1.5 text-xs font-semibold text-[#023727]">
                        {file.name}
                    </p>
                )}
                {!file && edit && (
                    <p className="mt-3 text-xs text-[#65716b]">
                        Leave empty to keep the current PDF
                    </p>
                )}
            </div>
            {(localError || error) && (
                <p className="mt-1.5 text-xs text-[#a12b24]">
                    {localError ?? error}
                </p>
            )}
        </div>
    );
}

function CatalogRow({ catalog }: { catalog: Catalog }) {
    const form = useForm<{ name: string; pdf: File | null }>({
        name: catalog.name,
        pdf: null,
    });
    const input = useRef<HTMLInputElement>(null);
    const [editing, setEditing] = useState(false);

    function update(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.put(`/admin/catalogs/${catalog.id}`, {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setEditing(false);
                form.reset('pdf');
                if (input.current) input.current.value = '';
            },
        });
    }

    function remove() {
        if (window.confirm(`Delete "${catalog.name}" and its PDF?`)) {
            router.delete(`/admin/catalogs/${catalog.id}`);
        }
    }

    return (
        <tr className="border-b border-[#e7e8e5] last:border-0">
            <td className="px-4 py-4 sm:px-6">
                {editing ? (
                    <form onSubmit={update} className="space-y-3">
                        <input value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} required maxLength={160} className="w-full rounded-md border border-[#c0c8c3] px-3 py-2 text-sm" />
                        <PdfDropzone
                            file={form.data.pdf}
                            inputRef={input}
                            onFile={(file) => form.setData('pdf', file)}
                            error={form.errors.pdf}
                            edit
                        />
                        {form.errors.name && <p className="text-xs text-[#a12b24]">{form.errors.name}</p>}
                        {form.errors.pdf && <p className="text-xs text-[#a12b24]">{form.errors.pdf}</p>}
                        <div className="flex gap-2">
                            <button type="submit" disabled={form.processing} className="rounded-md bg-[#023727] px-3 py-2 text-xs font-bold text-white">Save</button>
                            <button type="button" onClick={() => setEditing(false)} className="rounded-md border px-3 py-2 text-xs font-bold">Cancel</button>
                        </div>
                    </form>
                ) : (
                    <div>
                        <p className="font-semibold">{catalog.name}</p>
                        <p className="mt-1 text-xs text-[#65716b]">{catalog.created_at ?? '—'}</p>
                    </div>
                )}
            </td>
            <td className="px-4 py-4 sm:px-6">
                <a href={catalog.pdf_url} className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#023727] underline">
                    <FileText size={15} aria-hidden="true" /> Current PDF
                </a>
            </td>
            <td className="px-4 py-4 text-right sm:px-6">
                <div className="flex justify-end gap-2">
                    <button type="button" onClick={() => setEditing(true)} className="rounded-md border p-2" title="Edit"><Pencil size={15} /></button>
                    <button type="button" onClick={remove} className="rounded-md border border-[#e4c4c0] p-2 text-[#a12b24]" title="Delete"><Trash2 size={15} /></button>
                </div>
            </td>
        </tr>
    );
}

export default function CatalogAdminIndex({ catalogs }: { catalogs: Catalog[] }) {
    const form = useForm<{ name: string; pdf: File | null }>({ name: '', pdf: null });
    const input = useRef<HTMLInputElement>(null);
    function create(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/admin/catalogs', {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                if (input.current) input.current.value = '';
            },
        });
    }
    return (
        <ProductAdminLayout title="Catalogs" description="Add, edit, delete and replace PDFs for independent catalog records." action={false}>
            <section className="mb-6 rounded-xl border border-[#dce5de] bg-white p-4 shadow-sm sm:p-6">
                <h2 className="font-display text-lg font-semibold">Add a catalog</h2>
                <form onSubmit={create} className="mt-4 grid gap-3 md:grid-cols-2">
                    <div>
                        <input aria-label="Catalog name" value={form.data.name} onChange={(e) => form.setData('name', e.target.value)} placeholder="Catalog name" required maxLength={160} className="w-full rounded-md border border-[#c0c8c3] px-3 py-2.5 text-sm" />
                        {form.errors.name && <p className="mt-1 text-xs text-[#a12b24]">{form.errors.name}</p>}
                    </div>
                    <div>
                        <PdfDropzone
                            file={form.data.pdf}
                            inputRef={input}
                            onFile={(file) => form.setData('pdf', file)}
                            required
                            error={form.errors.pdf}
                        />
                    </div>
                    <button type="submit" disabled={form.processing || !form.data.name.trim() || !form.data.pdf} className="w-fit rounded-md bg-[#023727] px-4 py-2.5 text-sm font-bold text-white disabled:opacity-50">Add catalog</button>
                </form>
            </section>
            <section className="overflow-hidden rounded-xl border border-[#dce5de] bg-white shadow-sm">
                <table className="w-full text-left">
                    <thead className="border-b border-[#e7e8e5] bg-[#f3f4f1] text-xs font-bold uppercase text-[#65716b]"><tr><th className="px-4 py-3 sm:px-6">Catalog</th><th className="px-4 py-3 sm:px-6">PDF</th><th className="px-4 py-3 text-right sm:px-6">Actions</th></tr></thead>
                    <tbody>{catalogs.map((catalog) => <CatalogRow key={catalog.id} catalog={catalog} />)}</tbody>
                </table>
                {catalogs.length === 0 && <p className="p-8 text-center text-sm text-[#65716b]">No catalogs added yet.</p>}
            </section>
        </ProductAdminLayout>
    );
}
