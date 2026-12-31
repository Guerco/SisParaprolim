<?php

use App\Http\Controllers\Api\AtletaController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CepController;
use App\Http\Controllers\Api\DeficienciaController;
use App\Http\Controllers\Api\EstatisticaController;
use App\Http\Controllers\Api\ModalidadeController;
use App\Http\Controllers\Api\TipoDeficienciaController;
use App\Http\Controllers\Api\UserController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::post('/login', [AuthController::class, 'login']);

// --- ROTAS PROTEGIDAS (Precisam de Token) (nível 1: qualquer logado) ---
Route::middleware('auth:sanctum')->group(function () {
    // Nível 1: Qualquer usuário logado acessa
    Route::post('/logout', [AuthController::class, 'logout']);

    Route::get('estatisticas-gerais', [EstatisticaController::class, 'gerais']);

    Route::get('/user', function (Request $request) {
        return $request->user();
    });

    // Nível 2: professor (herda o 1)
    Route::middleware(['role:professor'])->group(function () {
        Route::get('atletas', [AtletaController::class, 'index']);

        Route::get('modalidades/opcoes', [ModalidadeController::class, 'opcoes']);
        Route::get('deficiencias/opcoes', [DeficienciaController::class, 'opcoes']);
        Route::get('tipos-deficiencias/opcoes', [TipoDeficienciaController::class, 'opcoes']);
    });

    // Nível 3: cadastro (herda o 2 e o 1)
    Route::middleware(['role:cadastro'])->group(function () {
        // modalidades
        Route::get('modalidades/{modalidade}/atletas', [ModalidadeController::class, 'atletas']);
        Route::apiResource('modalidades', ModalidadeController::class)->except(['create', 'edit', 'destroy']);

        // tipos-deficiencias
        Route::get('tipos-deficiencias/{tipo}/deficiencias', [TipoDeficienciaController::class, 'deficiencias']);
        Route::apiResource('tipos-deficiencias', TipoDeficienciaController::class)->except(['create', 'edit', 'destroy']);

        // ceps
        Route::get('ceps/buscar/{cep}', [CepController::class, 'showCep']);
        Route::apiResource('ceps', CepController::class)->except(['create', 'edit', 'destroy']);

        // deficiencias
        Route::get('deficiencias/{deficiencia}/atletas', [DeficienciaController::class, 'atletas']);
        Route::apiResource('deficiencias', DeficienciaController::class)->except(['create', 'edit', 'destroy']);

        // atletas (store/show/update; o index ficou no nível 2)
        Route::apiResource('atletas', AtletaController::class)->except(['index', 'create', 'edit', 'destroy']);
    });

    // Nível 4: admin (herda 3, 2 e 1)
    Route::middleware(['role:admin'])->group(function () {
        // Import é
        Route::post('atletas/importar', [AtletaController::class, 'importar']);

        // todo delete é 4
        Route::delete('modalidades/{modalidade}', [ModalidadeController::class, 'destroy']);
        Route::delete('tipos-deficiencias/{tipo}', [TipoDeficienciaController::class, 'destroy']);
        Route::delete('ceps/{cep}', [CepController::class, 'destroy']);
        Route::delete('deficiencias/{deficiencia}', [DeficienciaController::class, 'destroy']);
        Route::delete('atletas/{atleta}', [AtletaController::class, 'destroy']);

        // users: tudo 4
        Route::apiResource('users', UserController::class)->except(['create', 'edit']);
    });
});