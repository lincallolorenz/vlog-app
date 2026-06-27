<?php

namespace App\Http\Controllers;

use App\Models\Comment;
use App\Models\Post;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    /**
     * Get all comments for a post
     */
    public function index($postId)
    {
        Post::findOrFail($postId);

        $comments = Comment::where('post_id', $postId)
            ->whereNull('parent_comment_id')
            ->with(['user', 'replies.user'])
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json($comments);
    }

    /**
     * Add a comment to a post
     */
    public function store(Request $request, $postId)
    {
        $post = Post::findOrFail($postId);

        $validated = $request->validate([
            'content' => 'required|string|max:1000',
        ]);

        $comment = Comment::create([
            'post_id' => $postId,
            'user_id' => $request->user()->id,
            'content' => $validated['content'],
        ]);

        // Increment post comment count
        $post->increment('comments_count');

        return response()->json([
            'message' => 'Comment added successfully',
            'comment' => $comment->load('user'),
        ], 201);
    }

    /**
     * Reply to a comment
     */
    public function reply(Request $request, $postId, $commentId)
    {
        $post = Post::findOrFail($postId);
        $parentComment = Comment::findOrFail($commentId);

        $validated = $request->validate([
            'content' => 'required|string|max:1000',
        ]);

        $reply = Comment::create([
            'post_id' => $postId,
            'user_id' => $request->user()->id,
            'parent_comment_id' => $commentId,
            'content' => $validated['content'],
        ]);

        // Increment post comment count
        $post->increment('comments_count');

        return response()->json([
            'message' => 'Reply added successfully',
            'comment' => $reply->load('user'),
        ], 201);
    }

    /**
     * Update a comment
     */
    public function update(Request $request, $commentId)
    {
        $comment = Comment::findOrFail($commentId);

        // Check if user owns the comment
        if ($comment->user_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Unauthorized',
            ], 403);
        }

        $validated = $request->validate([
            'content' => 'required|string|max:1000',
        ]);

        $comment->update($validated);

        return response()->json([
            'message' => 'Comment updated successfully',
            'comment' => $comment,
        ]);
    }

    /**
     * Delete a comment
     */
    public function destroy(Request $request, $commentId)
    {
        $comment = Comment::findOrFail($commentId);

        // Check if user owns the comment
        if ($comment->user_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Unauthorized',
            ], 403);
        }

        $post = Post::findOrFail($comment->post_id);
        $replyCount = 0;

        // Count and delete all replies if this is a parent comment
        if (!$comment->parent_comment_id) {
            $replyCount = Comment::where('parent_comment_id', $comment->id)->count();
            Comment::where('parent_comment_id', $comment->id)->delete();
        }

        $comment->delete();

        // Decrement post comment count (1 for the comment + all its replies)
        $post->decrement('comments_count', 1 + $replyCount);

        return response()->json([
            'message' => 'Comment deleted successfully',
        ]);
    }
}