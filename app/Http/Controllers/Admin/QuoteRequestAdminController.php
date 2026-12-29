<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\QuoteRequest;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class QuoteRequestAdminController extends Controller
{
    public function index(): Response
    {
        $requests = QuoteRequest::query()
            ->latest()
            ->get()
            ->map(fn (QuoteRequest $quoteRequest): array => [
                'id' => $quoteRequest->id,
                'product_title' => $quoteRequest->product_title,
                'product_code' => $quoteRequest->product_code,
                'contact_name' => $quoteRequest->contact_name,
                'company' => $quoteRequest->company,
                'business_email' => $quoteRequest->business_email,
                'sample_quantity' => $quoteRequest->sample_quantity,
                'shipping_address' => $quoteRequest->shipping_address,
                'reviewed_at' => $quoteRequest->reviewed_at?->toIso8601String(),
                'created_at' => $quoteRequest->created_at?->toIso8601String(),
            ]);

        return Inertia::render('admin/quote-requests/index', [
            'requests' => $requests,
        ]);
    }

    public function updateReviewStatus(Request $request, QuoteRequest $quoteRequest): RedirectResponse
    {
        $request->validate([
            'reviewed' => ['required', 'boolean'],
        ]);

        $quoteRequest->update([
            'reviewed_at' => $request->boolean('reviewed') ? now() : null,
        ]);

        return back()->with('success', 'Quote request review status updated.');
    }
}
