<?php

namespace App\Http\Middleware;

use App\Models\SiteSetting;
use App\Support\PublicSiteCache;
use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureSiteIsAvailable
{
    public function handle(Request $request, Closure $next): Response
    {
        $maintenanceMode = PublicSiteCache::remember(
            'site-availability',
            fn (): bool => (bool) (SiteSetting::query()->value('maintenance_mode') ?? false),
            1,
        );

        if ($maintenanceMode) {
            return response()->view('maintenance', status: 503);
        }

        return $next($request);
    }
}
