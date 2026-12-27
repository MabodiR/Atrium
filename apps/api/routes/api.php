<?php

use App\Models\ConnectionSpace;
use Illuminate\Support\Facades\Route;

Route::prefix('v1')->group(function (): void {
    Route::get('/health', fn () => response()->json(['status' => 'ok', 'version' => '0.1.0']));
    Route::get('/spaces', fn () => response()->json(['data' => ConnectionSpace::query()
        ->orderBy('sort_order')->get(['id', 'name', 'enabled'])]));
});
