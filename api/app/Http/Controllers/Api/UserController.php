<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\CrudController;
use App\Http\Requests\User\StoreUserRequest;
use App\Http\Requests\User\UpdateUserRequest;
use App\Http\Services\UserService;
use Illuminate\Http\Request;

class UserController extends CrudController
{
    public function __construct(UserService $service)
    {
        parent::__construct($service);
    }

    public function index(Request $request)
    {
        return parent::_index($request);
    }

    public function store(StoreUserRequest $request)
    {
        return parent::_store($request);
    }

    public function show($id)
    {
        return parent::_show($id);
    }

    public function update(UpdateUserRequest $request, $id)
    {
        return parent::_update($request, $id);
    }

    public function destroy($id)
    {
        return parent::_destroy($id);
    }
}