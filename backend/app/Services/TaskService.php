<?php

namespace App\Services;

use App\Models\Task;
use Illuminate\Database\Eloquent\Collection;

class TaskService
{
    /**
     * @return Collection<int, Task>
     */
    public function list(): Collection
    {
        return Task::query()
            ->orderBy('id')
            ->get();
    }

    public function create(array $data): Task
    {
        return Task::query()->create([
            'title' => trim($data['title']),
            'completed' => false,
        ]);
    }

    public function setCompleted(Task $task, bool $completed): Task
    {
        $task->update(['completed' => $completed]);

        return $task;
    }

    public function delete(Task $task): void
    {
        $task->delete();
    }
}
