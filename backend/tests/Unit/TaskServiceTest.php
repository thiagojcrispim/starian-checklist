<?php

namespace Tests\Unit;

use App\Models\Task;
use App\Services\TaskService;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TaskServiceTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_creates_tasks_with_pending_status(): void
    {
        $service = new TaskService;

        $task = $service->create(['title' => '  Escrever README  ']);

        $this->assertSame('Escrever README', $task->title);
        $this->assertFalse($task->completed);
        $this->assertDatabaseHas('tasks', [
            'title' => 'Escrever README',
            'completed' => false,
        ]);
    }

    public function test_it_sets_task_completed_status(): void
    {
        $task = Task::factory()->create(['completed' => false]);

        $updated = (new TaskService)->setCompleted($task, true);

        $this->assertTrue($updated->completed);
        $this->assertDatabaseHas('tasks', [
            'id' => $task->id,
            'completed' => true,
        ]);
    }

    public function test_it_lists_tasks_in_creation_order(): void
    {
        Task::factory()->create(['title' => 'Primeira']);
        Task::factory()->create(['title' => 'Segunda']);

        $tasks = (new TaskService)->list();

        $this->assertSame(['Primeira', 'Segunda'], $tasks->pluck('title')->all());
    }
}
