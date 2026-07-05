<?php

namespace Tests\Feature;

use App\Models\Task;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TaskApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_it_lists_tasks(): void
    {
        Task::factory()->count(2)->create();

        $response = $this->getJson('/api/tarefas');

        $response->assertOk()
            ->assertJsonCount(2, 'data')
            ->assertJsonStructure([
                'data' => [
                    '*' => ['id', 'title', 'completed', 'createdAt', 'updatedAt'],
                ],
            ]);
    }

    public function test_it_creates_a_task(): void
    {
        $response = $this->postJson('/api/tarefas', [
            'title' => 'Revisar checklist',
        ]);

        $response->assertCreated()
            ->assertJsonPath('data.title', 'Revisar checklist')
            ->assertJsonPath('data.completed', false);

        $this->assertDatabaseHas('tasks', [
            'title' => 'Revisar checklist',
            'completed' => false,
        ]);
    }

    public function test_it_rejects_empty_title(): void
    {
        $this->postJson('/api/tarefas', ['title' => '   '])
            ->assertStatus(422)
            ->assertJsonValidationErrors('title');
    }

    public function test_it_marks_a_task_as_completed(): void
    {
        $task = Task::factory()->create(['completed' => false]);

        $response = $this->patchJson("/api/tarefas/{$task->id}", [
            'completed' => true,
        ]);

        $response->assertOk()
            ->assertJsonPath('data.completed', true);

        $this->assertDatabaseHas('tasks', [
            'id' => $task->id,
            'completed' => true,
        ]);
    }

    public function test_it_marks_a_task_as_pending_again(): void
    {
        $task = Task::factory()->create(['completed' => true]);

        $this->patchJson("/api/tarefas/{$task->id}", ['completed' => false])
            ->assertOk()
            ->assertJsonPath('data.completed', false);
    }

    public function test_it_rejects_update_without_completed_field(): void
    {
        $task = Task::factory()->create();

        $this->patchJson("/api/tarefas/{$task->id}", [])
            ->assertStatus(422)
            ->assertJsonValidationErrors('completed');
    }

    public function test_it_returns_not_found_when_updating_unknown_task(): void
    {
        $this->patchJson('/api/tarefas/999', ['completed' => true])
            ->assertNotFound();
    }

    public function test_it_deletes_a_task(): void
    {
        $task = Task::factory()->create();

        $this->deleteJson("/api/tarefas/{$task->id}")
            ->assertNoContent();

        $this->assertDatabaseMissing('tasks', [
            'id' => $task->id,
        ]);
    }

    public function test_it_returns_not_found_when_deleting_unknown_task(): void
    {
        $this->deleteJson('/api/tarefas/999')
            ->assertNotFound();
    }
}
