<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteContent;
use App\Support\PublicSiteCache;
use App\Support\SiteContentRegistry;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class SiteContentController extends Controller
{
    public function edit(): Response
    {
        $values = SiteContentRegistry::values();
        $groups = config('site-content.groups');
        $customizedKeys = SiteContent::query()
            ->pluck('content_key')
            ->flip();

        foreach ($groups as &$group) {
            foreach ($group['fields'] as &$field) {
                $field['type'] = $field['type'] ?? 'text';
                $field['value'] = $values[$field['key']];
                $field['customized'] = $customizedKeys->has($field['key']);
                if ($field['type'] === 'image' && $field['value']) {
                    $field['url'] = Storage::disk('public')->url($field['value']);
                }
            }
        }

        return Inertia::render('admin/site-content/index', [
            'groups' => $groups,
            'editableContent' => collect($values)
                ->filter(fn (mixed $value, string $key): bool => SiteContentRegistry::fields()[$key]['type'] !== 'image')
                ->map(fn (mixed $value): string => (string) $value)
                ->all(),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $editableFields = array_filter(
            SiteContentRegistry::fields(),
            fn (array $field): bool => $field['type'] !== 'image',
        );
        $keys = array_keys($editableFields);
        $rules = [
            'content' => ['required', 'array:'.implode(',', $keys), 'min:1'],
        ];

        foreach ($editableFields as $key => $field) {
            $rules["content.$key"] = $field['type'] === 'color'
                ? ['sometimes', 'required', 'string', 'regex:/\A#[0-9a-fA-F]{6}\z/']
                : ['sometimes', 'required', 'string', 'max:5000'];
        }

        $data = $request->validate($rules);

        DB::transaction(function () use ($data): void {
            foreach ($data['content'] as $key => $value) {
                SiteContent::query()->updateOrCreate(
                    ['content_key' => $key],
                    ['value' => $value],
                );
            }
        });
        PublicSiteCache::invalidate();

        return to_route('admin.site-content.edit')->with('success', 'Website section saved.');
    }

    public function uploadImage(Request $request, string $key): RedirectResponse
    {
        $field = SiteContentRegistry::fields()[$key] ?? null;
        abort_unless($field && $field['type'] === 'image', 404);

        $data = $request->validate([
            'image' => ['required', 'image', 'mimes:jpeg,png,webp', 'max:5120'],
        ]);

        $path = $data['image']->store("site-content/{$key}", 'public');
        if ($path === false) {
            throw new \RuntimeException('The website image could not be saved.');
        }

        $content = SiteContent::query()->firstOrNew(['content_key' => $key]);
        $oldPath = $content->exists ? $content->value : null;
        $content->value = $path;
        $content->save();
        PublicSiteCache::invalidate();

        if ($oldPath && $oldPath !== $path && Storage::disk('public')->exists($oldPath)) {
            if (! Storage::disk('public')->delete($oldPath)) {
                throw new \RuntimeException('The replaced website image could not be removed from storage.');
            }
        }
        return to_route('admin.site-content.edit')->with('success', 'Website image updated.');
    }

    public function resetImage(string $key): RedirectResponse
    {
        $field = SiteContentRegistry::fields()[$key] ?? null;
        abort_unless($field && $field['type'] === 'image', 404);

        $content = SiteContent::query()->where('content_key', $key)->first();
        if ($content) {
            $oldPath = $content->value;
            $content->delete();
            PublicSiteCache::invalidate();

            if ($oldPath && Storage::disk('public')->exists($oldPath)) {
                if (! Storage::disk('public')->delete($oldPath)) {
                    throw new \RuntimeException('The website image could not be removed from storage.');
                }
            }
        } else {
            PublicSiteCache::invalidate();
        }

        return to_route('admin.site-content.edit')->with('success', 'Default website image restored.');
    }
}
