<?php

use Illuminate\Support\Facades\Route;

Route::get('/', fn () => response()->json(['service' => 'Connection Platform API', 'health' => '/api/v1/health']));
