<?php

namespace App\Http\Requests\User;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateUserRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function attributes(): array
    {
        return [
            'name' => 'Nome',
            'user' => 'Usuário',
            'email' => 'E-mail',
            'password' => 'Senha',
            'role' => 'Perfil',
        ];
    }

    protected function prepareForValidation(): void
    {
        $dados = [];

        foreach (['name', 'user', 'email'] as $campo) {
            if ($this->has($campo) && $this->$campo !== null) {
                $dados[$campo] = trim((string) $this->$campo);
            }
        }

        if ($this->has('role') && $this->role !== null) {
            $dados['role'] = strtolower(trim((string) $this->role));
        }

        $this->merge($dados);
    }

    public function rules(): array
    {
        $id = $this->route('user');

        return [
            'name' => ['sometimes', 'required', 'string', 'min:3', 'max:200'],
            'user' => ['sometimes', 'required', 'string', 'min:3', 'max:50', 'regex:/^\S+$/', Rule::unique('users', 'user')->ignore($id)],
            'email' => ['sometimes', 'nullable', 'email', 'max:100', Rule::unique('users', 'email')->ignore($id)],
            'password' => ['sometimes', 'required', 'string', 'min:3'],
            'role' => ['sometimes', 'string', Rule::in(['professor', 'cadastro', 'admin'])],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'O nome não foi informado.',
            'name.string' => 'O nome deve ser uma string válida.',
            'name.min' => 'O nome deve possuir no mínimo 3 caracteres.',
            'name.max' => 'O nome deve possuir no máximo 200 caracteres.',

            'user.required' => 'O usuário não foi informado.',
            'user.string' => 'O usuário deve ser uma string válida.',
            'user.min' => 'O usuário deve possuir no mínimo 3 caracteres.',
            'user.max' => 'O usuário deve possuir no máximo 50 caracteres.',
            'user.regex' => 'O usuário não pode conter espaços.',
            'user.unique' => 'O usuário informado já está cadastrado.',

            'email.email' => 'O e-mail informado não é válido.',
            'email.max' => 'O e-mail deve possuir no máximo 100 caracteres.',
            'email.unique' => 'O e-mail informado já está cadastrado.',

            'password.required' => 'A senha não foi informada.',
            'password.string' => 'A senha deve ser uma string válida.',
            'password.min' => 'A senha deve possuir no mínimo 3 caracteres.',

            'role.string' => 'O perfil deve ser uma string válida.',
            'role.in' => 'O perfil deve ser professor, cadastro ou admin.',
        ];
    }
}