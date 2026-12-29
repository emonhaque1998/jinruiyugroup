<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Catalog;
use App\Support\PublicSiteCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class CatalogAdminController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/catalogs/index', [
            'catalogs' => Catalog::query()->latest()->get()->map(
                fn (Catalog $catalog): array => $this->catalogData($catalog),
            ),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:160', Rule::unique('catalogs', 'name')],
            'pdf' => ['required', 'file', 'mimes:pdf', 'max:10240'],
        ]);
        $pdfPath = $request->file('pdf')->store('catalogs', 'public');

        if ($pdfPath === false) {
            throw new \RuntimeException('The catalog PDF could not be saved.');
        }

        Catalog::create(['name' => $data['name'], 'pdf_path' => $pdfPath]);
        PublicSiteCache::invalidate();

        return to_route('admin.catalogs.index')->with('success', 'Catalog created successfully.');
    }

    public function update(Request $request, Catalog $catalog): RedirectResponse
    {
        $data = $request->validate([
            'name' => [
                'required',
                'string',
                'max:160',
                Rule::unique('catalogs', 'name')->ignore($catalog->id),
            ],
            'pdf' => ['nullable', 'file', 'mimes:pdf', 'max:10240'],
        ]);
        $oldPdfPath = $catalog->pdf_path;
        $newPdfPath = $request->file('pdf')?->store('catalogs', 'public');

        if ($request->hasFile('pdf') && $newPdfPath === false) {
            throw new \RuntimeException('The catalog PDF could not be saved.');
        }

        $catalog->update([
            'name' => $data['name'],
            'pdf_path' => $newPdfPath ?: $oldPdfPath,
        ]);
        PublicSiteCache::invalidate();

        if ($newPdfPath && $newPdfPath !== $oldPdfPath) {
            Storage::disk('public')->delete($oldPdfPath);
        }

        return to_route('admin.catalogs.index')->with('success', 'Catalog updated successfully.');
    }

    public function destroy(Catalog $catalog): RedirectResponse
    {
        $pdfPath = $catalog->pdf_path;
        $catalog->delete();
        PublicSiteCache::invalidate();
        Storage::disk('public')->delete($pdfPath);

        return to_route('admin.catalogs.index')->with('success', 'Catalog deleted successfully.');
    }

    private function catalogData(Catalog $catalog): array
    {
        return [
            'id' => $catalog->id,
            'name' => $catalog->name,
            'pdf_url' => route('catalogs.pdf', $catalog),
            'created_at' => $catalog->created_at?->toDateString(),
        ];
    }
}
