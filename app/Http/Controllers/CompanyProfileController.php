<?php

namespace App\Http\Controllers;

use App\Models\SiteSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class CompanyProfileController extends Controller
{
    private const PROFILE_PATH = 'company-profile/company-profile.pdf';

    public function about(): Response
    {
        return Inertia::render('about', [
            'companyProfileAvailable' => Storage::disk('public')->exists(self::PROFILE_PATH),
        ]);
    }

    public function dashboard(): Response
    {
        return Inertia::render('dashboard', [
            'companyProfileAvailable' => Storage::disk('public')->exists(self::PROFILE_PATH),
            'siteMaintenanceEnabled' => SiteSetting::query()->value('maintenance_mode') ?? false,
        ]);
    }

    public function download(): StreamedResponse
    {
        abort_unless(Storage::disk('public')->exists(self::PROFILE_PATH), 404);

        return Storage::disk('public')->download(
            self::PROFILE_PATH,
            'company-profile.pdf',
            ['Content-Type' => 'application/pdf'],
        );
    }

    public function upload(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'pdf' => ['required', 'file', 'mimes:pdf', 'max:10240'],
        ]);

        $path = Storage::disk('public')->putFileAs(
            'company-profile',
            $data['pdf'],
            'company-profile.pdf',
        );

        if ($path === false) {
            throw new \RuntimeException('The company profile PDF could not be saved.');
        }

        return to_route('dashboard')->with('success', 'Company profile uploaded successfully.');
    }
}
