<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class CheckRole
{
    private const HIERARCHY = [
        'professor' => 1,
        'cadastro' => 2,
        'admin' => 3,
    ];

    public function handle(Request $request, Closure $next, string ...$roles): Response
    {
        $user = $request->user();

        if (!$user) {
            return response()->json(['message' => 'Não autenticado.'], 401);
        }

        $userLevel = self::HIERARCHY[$user->role] ?? 0;

        $requiredLevel = min(array_map(
            fn(string $role) => self::HIERARCHY[$role] ?? PHP_INT_MAX,
            $roles
        ));

        if ($userLevel < $requiredLevel) {
            return response()->json(['message' => 'Acesso negado. Permissão insuficiente.'], 403);
        }

        return $next($request);
    }
}