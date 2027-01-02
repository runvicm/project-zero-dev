<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;

class UserController extends Controller
{
    public function user()
    {
        $userId = Auth::id();

        $data = Cache::remember("me:{$userId}", now()->addMinutes(10), function () {
            $user = Auth::user();

            return [
                'username' => $user->username
            ];
        });
        return $data;
    }
}
