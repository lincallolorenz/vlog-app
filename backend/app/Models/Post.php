<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Post extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'description',
        'content',
        'image',
        'video_url',
        'comments_count',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Get the user that owns the post
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Get all comments for the post.
     *
     * Only returns top-level comments (no parent_comment_id). Replies are
     * loaded separately via Comment::replies(), so without this filter,
     * replies would be returned twice: once here as a "top-level" comment,
     * and again nested under their parent comment's replies() relationship.
     */
    public function comments(): HasMany
    {
        return $this->hasMany(Comment::class)->whereNull('parent_comment_id');
    }

    /**
     * Get ALL comments for the post, including replies, ignoring nesting.
     * Useful for an accurate total count (withCount('allComments')).
     */
    public function allComments(): HasMany
    {
        return $this->hasMany(Comment::class);
    }
}