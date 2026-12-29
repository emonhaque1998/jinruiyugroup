<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class SustainabilityPageTest extends TestCase
{
    use RefreshDatabase;

    public function test_sustainability_has_a_dedicated_storefront_page(): void
    {
        $this->get(route('sustainability'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('sustainability'));

        $this->get(route('home'))
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('welcome'));
    }
}
