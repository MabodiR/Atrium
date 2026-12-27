<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Concerns\HasUuids;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class SpaceProfile extends Model
{
    use HasUuids;

    protected $fillable = ['user_space_id', 'display_name', 'bio'];

    protected function casts(): array
    {
        return ['published_at' => 'immutable_datetime'];
    }

    public function membership(): BelongsTo
    {
        return $this->belongsTo(UserSpace::class, 'user_space_id');
    }
}
