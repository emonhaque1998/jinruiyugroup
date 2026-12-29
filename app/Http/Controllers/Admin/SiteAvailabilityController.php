<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\SiteSetting;
use App\Support\PublicSiteCache;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class SiteAvailabilityController extends Controller
{
    public function update(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'maintenance_mode' => ['required', 'boolean'],
        ]);

        $setting = SiteSetting::query()->firstOrNew(['id' => 1]);
        $setting->maintenance_mode = $data['maintenance_mode'];
        $setting->save();
        PublicSiteCache::invalidate();

        return to_route('dashboard')->with('success', 'Website availability updated.');
    }
}
