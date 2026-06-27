<?php

namespace App\Http\Controllers;

use App\Models\Post;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class PostController extends Controller
{
    /**
     * Get all posts with user information
     */
    public function index()
    {
        $posts = Post::with('user')
            ->withCount(['allComments as comments_count'])
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return response()->json($posts);
    }

    /**
     * Create a new post
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'nullable|string|max:500',
            'content' => 'required|string',
            'image' => 'nullable|image|mimes:jpeg,png,jpg,gif,webp|max:5120',
            'image_url' => 'nullable|string|url',
            'video' => 'nullable|file|extensions:mp4,webm,mov,avi|max:51200',
            'video_url' => 'nullable|string|max:500',
        ]);

        $data = [
            'title' => $validated['title'],
            'description' => $validated['description'] ?? '',
            'content' => $validated['content'],
        ];

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('posts/images', 'public');
            $data['image'] = Storage::disk('public')->url($path);
        } elseif ($request->filled('image_url')) {
            $data['image'] = $request->input('image_url');
        }

        if ($request->hasFile('video')) {
            $path = $request->file('video')->store('posts/videos', 'public');
            $data['video_url'] = Storage::disk('public')->url($path);
        } elseif ($request->filled('video_url')) {
            $data['video_url'] = $request->input('video_url');
        }

        $post = $request->user()->posts()->create($data);

        return response()->json([
            'message' => 'Post created successfully',
            'post' => $post->load('user')->loadCount(['allComments as comments_count']),
        ], 201);
    }

    /**
     * Get a specific post with comments
     */
    public function show($id)
    {
        $post = Post::with(['user', 'comments.user', 'comments.replies.user'])
            ->findOrFail($id);

        return response()->json($post);
    }

    /**
     * Update a post
     */
    public function update(Request $request, $id)
    {
        $post = Post::findOrFail($id);

        // Check if user owns the post
        if ($post->user_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Unauthorized',
            ], 403);
        }

        $validated = $request->validate([
            'title' => 'sometimes|string|max:255',
            'description' => 'nullable|string|max:500',
            'content' => 'sometimes|string',
            'image' => 'nullable|string|url',
            'video_url' => 'nullable|string|url',
        ]);

        $post->update($validated);

        return response()->json([
            'message' => 'Post updated successfully',
            'post' => $post,
        ]);
    }

    /**
     * Delete a post
     */
    public function destroy(Request $request, $id)
    {
        $post = Post::findOrFail($id);

        // Check if user owns the post
        if ($post->user_id !== $request->user()->id) {
            return response()->json([
                'message' => 'Unauthorized',
            ], 403);
        }

        $post->delete();

        return response()->json([
            'message' => 'Post deleted successfully',
        ]);
    }

    /**
     * Get posts by a specific user
     */
    public function getUserPosts($userId)
    {
        $posts = Post::where('user_id', $userId)
            ->with('user')
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return response()->json($posts);
    }
}