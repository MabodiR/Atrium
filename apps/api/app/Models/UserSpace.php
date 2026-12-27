<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class UserSpace extends Model
{
    protected $fillable = ['user_id', 'space_id', 'status'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function space(): BelongsTo
    {
        return $this->belongsTo(ConnectionSpace::class, 'space_id');
    }

    public function profile(): HasOne
    {
        return $this->hasOne(SpaceProfile::class);
    }
}
