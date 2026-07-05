<?php

namespace Database\Seeders;

use App\Models\Task;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Test User',
            'email' => 'test@example.com',
        ]);

        collect([
            ['title' => 'Tarefa 1', 'completed' => false],
            ['title' => 'Tarefa 2', 'completed' => true],
            ['title' => 'Tarefa 3', 'completed' => false],
        ])->each(fn (array $task) => Task::query()->firstOrCreate(
            ['title' => $task['title']],
            ['completed' => $task['completed']]
        ));
    }
}
