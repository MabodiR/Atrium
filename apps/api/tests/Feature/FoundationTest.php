<?php

namespace Tests\Feature;

use App\Models\User;
use Filament\Facades\Filament;
use Tests\TestCase;

class FoundationTest extends TestCase
{
    public function test_health_does_not_require_database(): void
    {
        $this->getJson('/api/v1/health')->assertOk()->assertExactJson(['status' => 'ok', 'version' => '0.1.0']);
    }

    public function test_admin_requires_authentication(): void
    {
        $this->get('/admin')->assertRedirect('/admin/login');
    }

    public function test_regular_member_cannot_access_admin_panel(): void
    {
        $user = new User;
        $this->assertFalse($user->canAccessPanel(Filament::getPanel('admin')));
    }

    public function test_unknown_api_routes_do_not_expose_member_data(): void
    {
        $this->getJson('/api/v1/profiles')->assertNotFound();
    }
}
