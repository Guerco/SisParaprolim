<?php

namespace App\Http\Resources\User;

class UserListagemConfig
{
    public static function ordenaveis(): array
    {
        return [
            'id',
            'name',
            // 'user',
            // 'email',
            'role',
        ];
    }

    public static function ordenacaoPadrao(): array
    {
        return [
            'campo' => 'id',
            'direcao' => 'asc',
        ];
    }

    public static function filtraveis(): array
    {
        return [
            'role' => ['tipo' => 'enum', 'opcoes' => ['professor','cadastro', 'user']],
        ];
    }

    public static function buscaveis(): array
    {
        return [
            'name',
            'user',
            'email',
        ];
    }
}