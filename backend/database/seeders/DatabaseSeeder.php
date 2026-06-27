<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Post;
use App\Models\Comment;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $user1 = User::firstOrCreate(
            ['username' => 'johndoe'],
            [
                'email' => 'john@example.com',
                'password' => Hash::make('password123'),
                'name' => 'John Doe',
                'bio' => 'Content creator and vlogger',
                'avatar' => 'https://api.dicebear.com/7.x/avataaars/svg?seed=johndoe',
            ]
        );

        $user2 = User::firstOrCreate(
            ['username' => 'janedoe'],
            [
                'email' => 'jane@example.com',
                'password' => Hash::make('password123'),
                'name' => 'Jane Doe',
                'bio' => 'Travel vlogger and photographer',
                'avatar' => 'https://api.dicebear.com/7.x/avataaars/svg?seed=janedoe',
            ]
        );

        $post1 = Post::firstOrCreate(
            [
                'user_id' => $user1->id,
                'title' => 'My First Vlog Adventure',
            ],
            [
                'description' => 'An exciting journey to the mountains',
                'content' => 'Join me as I explore the beautiful mountain landscapes and share my experiences with nature. This vlog covers everything from hiking tips to photography techniques. The journey was incredible and I learned so much about nature photography.',
                'image' => 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
                'video_url' => 'https://www.youtube.com/embed/dQw4w9WgXcQ',
            ]
        );

        $post2 = Post::firstOrCreate(
            [
                'user_id' => $user2->id,
                'title' => 'Cooking Channel: Pasta Perfection',
            ],
            [
                'description' => 'Learn how to make authentic Italian pasta',
                'content' => 'Today I\'m sharing my favorite pasta recipe that I learned from my grandmother in Italy. Simple ingredients but amazing flavors! The key is in the quality of the ingredients and patience.',
                'image' => 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800',
            ]
        );

        $comment1 = Comment::firstOrCreate(
            [
                'post_id' => $post1->id,
                'user_id' => $user2->id,
                'content' => 'Amazing video! The cinematography is incredible.',
                'parent_comment_id' => null,
            ]
        );

        Comment::firstOrCreate(
            [
                'post_id' => $post1->id,
                'user_id' => $user1->id,
                'parent_comment_id' => $comment1->id,
                'content' => 'Thank you so much! I used a Canon R5 for this shoot.',
            ]
        );

        Comment::firstOrCreate(
            [
                'post_id' => $post2->id,
                'user_id' => $user1->id,
                'content' => 'This recipe looks delicious! Can\'t wait to try it.',
                'parent_comment_id' => null,
            ]
        );
    }
}
