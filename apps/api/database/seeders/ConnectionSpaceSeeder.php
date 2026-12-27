<?php

namespace Database\Seeders;

use App\Models\ConnectionSpace;
use Illuminate\Database\Seeder;

class ConnectionSpaceSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([['dating', 'Dating', true], ['mentorship', 'Mentorship', false], ['business', 'Business Partnerships', false], ['networking', 'Professional Networking', false]] as $order => [$id, $name, $enabled]) {
            ConnectionSpace::query()->updateOrCreate(['id' => $id], compact('name', 'enabled') + ['sort_order' => $order]);
        }
    }
}
