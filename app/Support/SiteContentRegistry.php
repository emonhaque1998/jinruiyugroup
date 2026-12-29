<?php

namespace App\Support;

use App\Models\SiteContent;
use Illuminate\Support\Facades\Storage;

class SiteContentRegistry
{
    /**
     * @return array<string, array<string, mixed>>
     */
    public static function fields(): array
    {
        $fields = [];

        foreach (config('site-content.groups', []) as $group) {
            foreach ($group['fields'] as $field) {
                $fields[$field['key']] = [
                    ...$field,
                    'type' => $field['type'] ?? 'text',
                ];
            }
        }

        return $fields;
    }

    /**
     * @return array<string, string|null>
     */
    public static function values(): array
    {
        return PublicSiteCache::remember('site-content', function (): array {
            $fields = self::fields();
            $values = array_map(fn (array $field): ?string => $field['default'], $fields);

            foreach (SiteContent::query()->get(['content_key', 'value']) as $content) {
                if (! array_key_exists($content->content_key, $fields)) {
                    continue;
                }

                $values[$content->content_key] = $content->value;
            }

            return $values;
        }, 10);
    }

    /**
     * @return array<string, string|null>
     */
    public static function publicValues(): array
    {
        $values = self::values();

        foreach (self::fields() as $key => $field) {
            if ($field['type'] === 'image' && $values[$key]) {
                $values[$key] = Storage::disk('public')->url($values[$key]);
            }
        }

        return $values;
    }
}
