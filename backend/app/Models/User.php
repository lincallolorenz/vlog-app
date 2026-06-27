<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable; 
use Illuminate\Database\Eloquent\Relations\HasMany;
use Laravel\Sanctum\HasApiTokens; 

class User extends Authenticatable 
{
    use HasApiTokens, HasFactory; 

    protected $fillable = [
        'username',
        'email',
        'password',
        'name',
        'bio',
        'avatar',
    ];

    protected $hidden = [
        'password',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'password' => 'hashed', 
    ];

    /**
     * Get all posts by the user
     */
    public function posts(): HasMany
    {
        return $this->hasMany(Post::class);
    }

    /**
     * Get all comments by the user
     */
    public function comments(): HasMany
    {
        return $this->hasMany(Comment::class);
    }
}