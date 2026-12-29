<?php

namespace App\Support;

use Closure;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Str;

class PublicSiteCache
{
    private const VERSION_KEY = 'public-site-cache-version';

    public static function remember(string $key, Closure $callback, int $minutes = 5): mixed
    {
        $cache = Cache::store('database');
        $version = $cache->get(self::VERSION_KEY, 'initial');

        return $cache->remember(
            "public-site:{$version}:{$key}",
            now()->addMinutes($minutes),
            $callback,
        );
    }

    public static function invalidate(): void
    {
        Cache::store('database')->forever(self::VERSION_KEY, (string) Str::uuid());
    }
}
