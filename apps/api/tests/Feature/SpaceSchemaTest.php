<?php

namespace Tests\Feature;

use App\Models\ConnectionSpace;
use App\Models\SpaceProfile;
use App\Models\User;
use App\Models\UserSpace;
use Illuminate\Database\QueryException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class SpaceSchemaTest extends TestCase
{
    use RefreshDatabase;

    public function test_seed_is_idempotent_and_only_dating_is_enabled(): void
    {
        $this->seed();
        $this->seed();
        $this->assertSame(4, ConnectionSpace::count());
        $this->assertSame(['dating'], ConnectionSpace::where('enabled', true)->pluck('id')->all());
        $this->getJson('/api/v1/spaces')->assertOk()->assertJsonCount(4, 'data');
        $this->assertNotEmpty(DB::selectOne('SELECT PostGIS_Version() AS version')->version);
    }

    public function test_one_account_has_distinct_private_space_profiles(): void
    {
        $this->seed();
        $user = User::factory()->create();
        $ids = [];
        foreach (['dating', 'mentorship'] as $space) {
            $membership = UserSpace::create(['user_id' => $user->id, 'space_id' => $space]);
            $profile = SpaceProfile::create(['user_space_id' => $membership->id, 'display_name' => $space]);
            $ids[] = $profile->id;
            $this->assertSame('private', $profile->fresh()->visibility);
            $this->assertNull($profile->fresh()->published_at);
        }
        $this->assertCount(2, $user->spaces);
        $this->assertNotSame($ids[0], $ids[1]);
    }

    public function test_duplicate_membership_is_rejected_by_database(): void
    {
        $this->seed();
        $user = User::factory()->create();
        $attributes = ['user_id' => $user->id, 'space_id' => 'dating'];
        UserSpace::create($attributes);
        $this->expectException(QueryException::class);
        UserSpace::create($attributes);
    }
}
