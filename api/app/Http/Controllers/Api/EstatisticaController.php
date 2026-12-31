<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Services\EstatisticaService;

class EstatisticaController extends Controller
{
    public function __construct(private EstatisticaService $service) {}

    public function gerais()
    {
        return response()->json(
            $this->service->getEstatisticasGerais(),
            200,
            [],
            JSON_UNESCAPED_UNICODE
        );
    }
}