<?php

namespace App\Http\Services;

use App\Models\Atleta;
use App\Models\Modalidade;
use Illuminate\Support\Facades\DB;

class EstatisticaService
{
    public function getEstatisticasGerais(): array
    {
        $total = Atleta::count();
        $ativos = Atleta::where('esta_ativo', true)->count();

        $expirados = Atleta::whereNotNull('data_vencimento_atestado')
            ->whereDate('data_vencimento_atestado', '<=', now()->toDateString())
            ->count();

        $modalidades = DB::table('atletas_modalidades')
            ->join('modalidades', 'modalidades.id', '=', 'atletas_modalidades.modalidade_id')
            ->select('modalidades.id', 'modalidades.nome as modalidade', DB::raw('count(*) as total_atletas'))
            ->groupBy('modalidades.id', 'modalidades.nome')
            ->orderByDesc('total_atletas')
            ->limit(3)
            ->get()
            ->map(fn ($m) => [
                'id' => $m->id,
                'modalidade' => $m->modalidade,
                'total_atletas' => (int) $m->total_atletas,
            ])
            ->all();

        return [
            'total_atletas' => $total,
            'total_atletas_ativos' => $ativos,
            'total_atletas_inativos' => $total - $ativos,
            'total_atletas_atestado_expirado' => $expirados,
            'modalidades' => $modalidades,
        ];
    }
}