<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function funRegister(Request $request){
        // Validaciones
        $request->validate([
            "name" => "required|string",
            "email" => "required|email|unique:users",
            "password" => "required|string|min:6"
        ]);
        // Guardar en la base de datos
        $usuario = new User();
        $usuario->name = $request->name;
        $usuario->email = $request->email;
        $usuario->password = bcrypt($request->password);
        $usuario->save();

        return response()->json([
            "message" => "Usuario registrado exitosamente",
            "user" => $usuario
        ]);
    }

    public function funLogin(Request $request){
        // validar
        $credenciales = $request->validate([
            "email" => "required|email",
            "password" => "required|string",
        ]);
        // verificar email y password
        if(!Auth::attempt($credenciales)){
            return response()->json([
                "message" => "Credenciales Incorrectas"
            ], 401);
        }

        // Generar Token
        $token = $request->user()->createToken("TokenAuth")->plainTextToken;

        $usuario = Auth::user();
        if(count($usuario->roles) > 0){
            $array_permisos = $usuario->roles()->with('permisos')
                                                ->get()
                                                ->pluck('permisos')
                                                ->flatten()
                                                ->map(function($permiso){
                                                    return array('action' => $permiso->nombre);
                                                })
                                                ->unique();
            $aux = [];
            foreach($array_permisos as $per){
                array_push($aux, $per);
            }

            $usuario->permisos = $aux;

            
        }


        // responder con el token
        return response()->json([
            "access_token" => $token,
            "usuario" => $request->user()
        ]);
    }


    public function funProfile(Request $request){
        return response()->json( $request->user());
    }

    public function funLogout(Request $request){
        $request->user()->currentAccessToken()->delete();
        return response()->json([
            "message" => "Logout"
        ]);
    }

}
