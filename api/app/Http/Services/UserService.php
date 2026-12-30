<?php

namespace App\Http\Services;

use App\Http\Requests\User\StoreUserRequest;
use App\Http\Requests\User\UpdateUserRequest;
use App\Http\Resources\User\UserListagemConfig;
use App\Http\Resources\User\UserListagemResource;
use App\Http\Resources\User\UserResource;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class UserService
{
    public function getAll(Request $request)
    {
        $semPaginacao = filter_var($request->query('paginacao', 'true'), FILTER_VALIDATE_BOOLEAN) === false;

        $query = $this->aplicarFiltrosGetAll(User::query(), $request);
        $query = $this->aplicarOrdenacaoGetAll($query, $request);

        if ($semPaginacao) {
            return UserListagemResource::collection($query->get());
        }

        $perPage = (int) $request->input('por_pag', 15);
        $perPage = min(max($perPage, 1), 100);

        $users = $query
            ->paginate($perPage)
            ->withQueryString();

        return UserListagemResource::collection($users);
    }

    private function aplicarFiltrosGetAll($query, Request $request)
    {
        $busca = trim((string) $request->input('busca', ''));

        $filtros = UserListagemConfig::filtraveis();

        foreach ($filtros as $campo => $config) {
            $valor = $request->query($campo);

            if ($valor === null) {
                continue;
            }

            if ($config['tipo'] === 'enum') {
                if (in_array($valor, $config['opcoes'], true)) {
                    $query->where($campo, $valor);
                }
            }
        }

        $camposBusca = UserListagemConfig::buscaveis();

        return $query->when(
            $busca !== '' && !empty($camposBusca),
            fn ($q) => $q->where(function ($q) use ($busca, $camposBusca) {
                $termo = '%' . addcslashes($busca, '%_\\') . '%';

                foreach ($camposBusca as $indice => $campo) {
                    if ($indice === 0) {
                        $q->where($campo, 'like', $termo);
                    } else {
                        $q->orWhere($campo, 'like', $termo);
                    }
                }
            })
        );
    }

    private function aplicarOrdenacaoGetAll($query, Request $request)
    {
        $campo = $request->query('ordenar_por');
        $direcao = $request->query('direcao', 'asc') === 'desc' ? 'desc' : 'asc';

        if ($campo && in_array($campo, UserListagemConfig::ordenaveis())) {
            return $query->orderBy($campo, $direcao);
        }

        $padrao = UserListagemConfig::ordenacaoPadrao();

        return $query->orderBy($padrao['campo'], $padrao['direcao']);
    }

    public function findById($id)
    {
        $user = User::findOrFail($id);

        return new UserResource($user);
    }

    public function create(StoreUserRequest $request)
    {
        DB::transaction(function () use ($request) {
            $dados = $request->validated();

            if (!isset($dados['role'])) {
                $dados['role'] = 'user';
            }

            User::create($dados);
        });
    }

    public function edit(UpdateUserRequest $request, $id)
    {
        DB::transaction(function () use ($request, $id) {
            $user = User::findOrFail($id);

            $dados = $request->validated();

            $user->update($dados);
        });
    }

    public function remove($id)
    {
        $user = User::findOrFail($id);
        $user->delete();
    }
}