<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class UpdateTaskRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'completed' => ['required', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'completed.required' => 'O status de conclusão é obrigatório.',
            'completed.boolean' => 'O status de conclusão deve ser verdadeiro ou falso.',
        ];
    }
}
