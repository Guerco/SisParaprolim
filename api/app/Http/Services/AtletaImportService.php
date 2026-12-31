<?php

namespace App\Http\Services;

use App\Models\Atleta;
use App\Models\Deficiencia;
use App\Models\Modalidade;
use App\Models\TipoDeficiencia;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Validation\ValidationException;

class AtletaImportService
{
    /**
     * Mapeamento coluna do CSV -> campo do banco.
     * (O cabeçalho do CSV é lido em maiúsculo; as chaves aqui também.)
     */
    private const MAPA_COLUNAS = [
        'ATLETA_NOME' => 'nome',
        'ATLETA_CPF' => 'cpf',
        'ATLETA_DATA_NASCIMENTO' => 'data_nascimento',
        'ATLETA_SEXO' => 'sexo',
        'ATLETA_TIPO_SANGUINEO' => 'tipo_sanguineo',
        'ATLETA_ESTADO_CIVIL' => 'estado_civil',
        'ATLETA_UF_NASCIMENTO' => 'uf_nascimento',
        'ATLETA_DATA_ADMISSAO' => 'data_admissao',
        'ATLETA_TELEFONE_1' => 'telefone_1',
        'ATLETA_TELEFONE_2' => 'telefone_2',
        'ATLETA_EMAIL' => 'email',
        'ATLETA_NIS' => 'nis',
        'ATLETA_NOME_MAE' => 'nome_mae',
        'ATLETA_CPF_RESPONSAVEL' => 'cpf_responsavel',
        'ATLETA_NOME_PAI' => 'nome_pai',
        'ATLETA_RESPONSAVEL' => 'responsavel',
        'ATLETA_ORG_EXPEDIDOR_DOCUMENTO' => 'org_expedidor_documento',
        'ATLETA_UF_REGISTRO_DOCUMENTO' => 'uf_registro_documento',
        'ATLETA_DATA_EXPEDICAO_DOCUMENTO' => 'data_expedicao_documento',
        'ATLETA_ENDERECO_CEP' => 'endereco_cep',
        'ATLETA_ENDERECO_LOGRADOURO' => 'endereco_logradouro',
        'ATLETA_ENDERECO_NUMERO' => 'endereco_numero',
        'ATLETA_ENDERECO_COMPLEMENTO' => 'endereco_complemento',
        'ATLETA_ENDERECO_CIDADE' => 'endereco_cidade',
        'ATLETA_ENDERECO_UF' => 'endereco_uf',
        'ATLETA_DATA_VENCIMENTO_ATESTADO' => 'data_vencimento_atestado',
        'ATLETA_VALIDADE_TERMO_IMAGEM' => 'validade_termo_imagem',
        'ATLETA_CUIDADOS_ESPECIAIS' => 'cuidados_especiais',
    ];

    /**
     * Campos que NÃO passam por uppercase/trim de texto
     * (datas e números já têm tratamento próprio).
     */
    private const CAMPOS_NAO_TEXTO = [
        'cpf', 'nis', 'cpf_responsavel', 'telefone_1', 'telefone_2', 'endereco_cep',
        'data_nascimento', 'data_admissao', 'data_expedicao_documento',
        'data_vencimento_atestado', 'validade_termo_imagem',
    ];

    /**
     * Processa o CSV e devolve ['importados' => N, 'erros' => [ { linha, mensagem } ]].
     */
    public function importar(UploadedFile $arquivo): array
    {
        $caminho = $arquivo->getRealPath();
        $handle = fopen($caminho, 'r');

        if (!$handle) {
            return ['importados' => 0, 'erros' => [['linha' => 0, 'mensagem' => 'Não foi possível abrir o arquivo.']]];
        }

        $cabecalho = fgetcsv($handle, 0, ';');
        if (!$cabecalho) {
            fclose($handle);
            return ['importados' => 0, 'erros' => [['linha' => 0, 'mensagem' => 'Cabeçalho do CSV não encontrado.']]];
        }

        // Normaliza cabeçalho (tira BOM e força maiúsculo)
        $cabecalho = array_map(
            fn($c) => strtoupper(trim(preg_replace('/^\xEF\xBB\xBF/', '', (string) $c))),
            $cabecalho
        );

        $importados = 0;
        $erros = [];
        $linhaNumero = 1;

        while (($linha = fgetcsv($handle, 0, ';')) !== false) {
            $linhaNumero++;

            if (count($linha) === 1 && trim((string) $linha[0]) === '') {
                continue;
            }

            if (count($linha) !== count($cabecalho)) {
                $erros[] = ['linha' => $linhaNumero, 'mensagem' => 'Número de colunas inválido.'];
                continue;
            }

            $dados = array_combine($cabecalho, $linha);

            if (
                strtoupper(trim((string) ($dados['ATLETA_NOME'] ?? ''))) === 'NI' &&
                strtoupper(trim((string) ($dados['ATLETA_CPF'] ?? ''))) === 'NI'
            ) {
                continue;
            }

            try {
                $this->importarLinha($dados);
                $importados++;
            } catch (ValidationException $e) {
                $erros[] = [
                    'linha' => $linhaNumero,
                    'mensagem' => implode(' ', collect($e->errors())->flatten()->all()),
                ];
            } catch (\Throwable $e) {
                $erros[] = [
                    'linha' => $linhaNumero,
                    'mensagem' => $e->getMessage(),
                ];
            }
        }

        fclose($handle);

        return [
            'importados' => $importados,
            'erros' => array_slice($erros, 0, 50),
            'erros_total' => count($erros),
        ];
    }

    /**
     * Importa uma linha dentro de transação própria.
     */
    private function importarLinha(array $dadosCsv): void
    {
        DB::transaction(function () use ($dadosCsv) {
            $atletaDados = $this->extrairDadosAtleta($dadosCsv);

            $validados = Validator::make($atletaDados, $this->regrasAtleta(), $this->mensagensAtleta())->validate();

            foreach ($validados as $k => $v) {
                if (is_string($v) && trim($v) === '') {
                    $validados[$k] = null;
                }
            }

            $atleta = Atleta::firstOrCreate(
                ['cpf' => $validados['cpf']],
                array_merge($validados, [
                    'data_admissao' => $validados['data_admissao'] ?? now()->toDateString(),
                ])
            );

            if (!$atleta->num_cad) {
                $atleta->num_cad = 'P' . str_pad($atleta->id, 5, '0', STR_PAD_LEFT);
                $atleta->save();
            }

            $this->resolverVinculos($atleta, $dadosCsv);
        });
    }

    /**
     * Extrai do CSV só as colunas mapeadas, limpando valores.
     */
    private function extrairDadosAtleta(array $dadosCsv): array
    {
        $dados = [];

        foreach (self::MAPA_COLUNAS as $colunaCsv => $campoBanco) {
            $valor = $dadosCsv[$colunaCsv] ?? null;
            if ($valor === null)
                continue;

            $valor = $this->limparTexto($valor);

            // Documentos/telefones/CEP: só dígitos
            if (in_array($campoBanco, ['cpf', 'nis', 'cpf_responsavel', 'telefone_1', 'telefone_2', 'endereco_cep'], true)) {
                $valor = $valor !== null ? preg_replace('/\D/', '', $valor) : null;
                if ($valor === '')
                    $valor = null;
            }

            // Datas: aceita YYYY-MM-DD ou dd/mm/aaaa; devolve YYYY-MM-DD
            if (in_array($campoBanco, ['data_nascimento', 'data_admissao', 'data_expedicao_documento', 'data_vencimento_atestado', 'validade_termo_imagem'], true) && $valor) {
                $valor = $this->normalizarData($valor);
            }

            // Todo campo de texto -> maiúsculo + trim + colapso de espaços
            if (!in_array($campoBanco, self::CAMPOS_NAO_TEXTO, true) && $valor !== null) {
                $valor = $this->textoMaiusculo($valor);
            }

            $dados[$campoBanco] = $valor;
        }

        return $dados;
    }

    /**
     * Limpa um valor bruto: trim, colapso de espaços, 'NI'/vazio -> null.
     */
    private function limparTexto($valor): ?string
    {
        $valor = trim((string) $valor);
        if ($valor === '' || strtoupper($valor) === 'NI') {
            return null;
        }
        // colapsa múltiplos espaços em um
        return preg_replace('/\s+/', ' ', $valor);
    }

    /**
     * Força maiúsculo (para comparação/salvamento sem case sensitivity).
     */
    private function textoMaiusculo(?string $valor): ?string
    {
        if ($valor === null) return null;
        return mb_strtoupper(trim($valor), 'UTF-8');
    }

    /**
     * Normaliza data em vários formatos para YYYY-MM-DD.
     */
    private function normalizarData(?string $valor): ?string
    {
        $valor = trim((string) $valor);
        if ($valor === '' || strtoupper($valor) === 'NI')
            return null;

        if (preg_match('/^\d{4}-\d{2}-\d{2}/', $valor)) {
            return substr($valor, 0, 10);
        }
        if (preg_match('/^(\d{2})\/(\d{2})\/(\d{4})$/', $valor, $m)) {
            return "{$m[3]}-{$m[2]}-{$m[1]}";
        }
        try {
            return \Carbon\Carbon::parse($valor)->toDateString();
        } catch (\Throwable) {
            return null;
        }
    }

    /**
     * Regras de validação por linha (reaproveita o core do StoreAtletaRequest).
     */
    private function regrasAtleta(): array
    {
        return [
            'nome' => ['required', 'string', 'min:3', 'max:200'],
            'cpf' => ['required', 'digits:11', 'unique:atletas,cpf'],
            'data_nascimento' => ['nullable', 'date'],
            'uf_nascimento' => ['nullable', 'string', 'size:2'],
            'sexo' => ['nullable', 'in:M,F'],
            'tipo_sanguineo' => ['nullable', 'in:A+,A-,B+,B-,AB+,AB-,O+,O-'],
            'estado_civil' => ['nullable', 'string', 'size:1'],
            'data_admissao' => ['nullable', 'date'],
            'telefone_1' => ['nullable', 'digits_between:8,11'],
            'telefone_2' => ['nullable', 'digits_between:8,11'],
            'email' => ['nullable', 'email', 'max:100'],
            'nis' => ['nullable', 'digits:11', 'unique:atletas,nis'],
            'cpf_responsavel' => ['nullable', 'digits:11'],
            'endereco_cep' => ['nullable', 'digits:8'],
            'data_vencimento_atestado' => ['nullable', 'date'],
            'validade_termo_imagem' => ['nullable', 'date'],
        ];
    }

    /**
     * Resolve e associa deficiências/modalidades ao atleta.
     */
    private function resolverVinculos(Atleta $atleta, array $dadosCsv): void
    {
        // Tipo de deficiência — normaliza antes de comparar
        $tipo = $this->textoMaiusculo($this->limparTexto($dadosCsv['TIPO_DEFICIENCIA_TIPO'] ?? ''));
        $cid = $this->textoMaiusculo($this->limparTexto($dadosCsv['DEFICIENCIA_CID_10'] ?? ''));
        $descDef = $this->textoMaiusculo($this->limparTexto($dadosCsv['DEFICIENCIA_DESCRICAO'] ?? ''));

        if ($tipo && $cid) {
            $tipoModel = TipoDeficiencia::firstOrCreate(
                ['tipo' => $tipo],
                ['descricao' => $tipo]
            );

            $deficiencia = Deficiencia::firstOrCreate(
                ['cid_10' => $cid],
                [
                    'descricao_deficiencia' => $descDef ?? $cid,
                    'tipo_deficiencia_id' => $tipoModel->id,
                ]
            );

            $atleta->deficiencias()->syncWithoutDetaching([
                $deficiencia->id => ['possui_laudo' => false],
            ]);
        }

        // Modalidades (1 e 2) — normaliza nome antes do firstOrCreate
        foreach (['MODALIDADE_DESCRICAO_1', 'MODALIDADE_DESCRICAO_2'] as $coluna) {
            $nome = $this->textoMaiusculo($this->limparTexto($dadosCsv[$coluna] ?? ''));
            if (!$nome) continue;

            $modalidade = Modalidade::firstOrCreate(['nome' => $nome]);

            $atleta->modalidades()->syncWithoutDetaching([
                $modalidade->id => ['classe' => null],
            ]);
        }
    }

    private function mensagensAtleta(): array
    {
        return [
            'nome.required' => 'O nome não foi informado.',
            'nome.min' => 'O nome deve possuir no mínimo 3 caracteres.',
            'nome.max' => 'O nome deve possuir no máximo 200 caracteres.',
            'cpf.required' => 'O CPF não foi informado.',
            'cpf.digits' => 'O CPF deve possuir exatamente 11 dígitos.',
            'cpf.unique' => 'O CPF informado já está cadastrado.',
            'data_nascimento.date' => 'A data de nascimento deve ser uma data válida.',
            'uf_nascimento.size' => 'A UF de nascimento deve possuir exatamente 2 caracteres.',
            'sexo.in' => 'O sexo deve ser M ou F.',
            'tipo_sanguineo.in' => 'O tipo sanguíneo deve ser A+, A-, B+, B-, AB+, AB-, O+ ou O-.',
            'estado_civil.size' => 'O estado civil deve possuir exatamente 1 caractere.',
            'data_admissao.date' => 'A data de admissão deve ser uma data válida.',
            'telefone_1.digits_between' => 'O telefone 1 deve possuir entre 8 e 11 dígitos.',
            'telefone_2.digits_between' => 'O telefone 2 deve possuir entre 8 e 11 dígitos.',
            'email.email' => 'O e-mail informado não é válido.',
            'email.max' => 'O e-mail deve possuir no máximo 100 caracteres.',
            'nis.digits' => 'O NIS deve possuir exatamente 11 dígitos.',
            'nis.unique' => 'O NIS informado já está cadastrado.',
            'cpf_responsavel.digits' => 'O CPF do responsável deve possuir exatamente 11 dígitos.',
            'endereco_cep.digits' => 'O CEP deve possuir exatamente 8 dígitos.',
            'data_vencimento_atestado.date' => 'A data de vencimento do atestado deve ser uma data válida.',
            'validade_termo_imagem.date' => 'A validade do termo de imagem deve ser uma data válida.',
        ];
    }
}