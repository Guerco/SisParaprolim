<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::factory()->admin()->create([
            'name' => 'Admin Teste',
            'user' => 'admin',
            'email' => 'admin@teste.com',
        ]);

        User::factory()->professor()->create([
            'name' => 'Professor Teste',
            'user' => 'professor',
            'email' => 'professor@teste.com',
        ]);

        User::factory()->cadastro()->create([
            'name' => 'Cadastro Teste',
            'user' => 'cadastro',
            'email' => 'cadastro@teste.com',
        ]);

        User::factory()->count(100)->create();
    }
}