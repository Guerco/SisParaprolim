<?php

namespace App\Http\Requests\Atleta;

use Illuminate\Foundation\Http\FormRequest;

class ImportAtletaRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'arquivo' => ['required', 'file', 'mimes:csv,txt', 'max:5120'],
        ];
    }

    public function messages(): array
    {
        return [
            'arquivo.required' => 'O arquivo CSV não foi enviado.',
            'arquivo.file' => 'O arquivo enviado é inválido.',
            'arquivo.mimes' => 'O arquivo deve ser um CSV (.csv ou .txt).',
            'arquivo.max' => 'O arquivo deve possuir no máximo 5 MB.',
        ];
    }
}