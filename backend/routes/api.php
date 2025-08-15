
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\UserController;

// Rutas de autenticación
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
Route::middleware('jwt.auth')->post('/logout', [AuthController::class, 'logout']);

// Rutas de usuario protegidas
Route::middleware('jwt.auth')->put('/user', [UserController::class, 'update']);
Route::middleware('jwt.auth')->put('/user/password', [UserController::class, 'updatePassword']);

// Ruta de prueba
Route::any('/test', function () {
    return response()->json(['ok' => true]);
});
