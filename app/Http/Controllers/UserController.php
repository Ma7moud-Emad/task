<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UserController extends Controller
{
    public function index()
    {
        $users = [
            ['name' => __('messages.ahmed'), 'email' => 'ahmed@example.com'],
            ['name' => __('messages.noh'), 'email' => 'noh@example.com'],
            ['name' => __('messages.reda'), 'email' => 'reda@example.com'],
            ['name' => __('messages.saeed'), 'email' => 'saeed@example.com'],
            ['name' => __('messages.mahmoud'), 'email' => 'mahmoud@example.com'],
        ];
        return view('users', compact('users'));
    }

    public function add(Request $request)
    {
        // In a real application, this would handle form submission
        return response()->json(['message' => 'User added successfully']);
    }

    public function edit($id, Request $request)
    {
        // In a real application, this would handle form submission
        return response()->json(['message' => 'User updated successfully']);
    }

    public function delete($id)
    {
        // In a real application, this would delete the user
        return response()->json(['message' => 'User deleted successfully']);
    }

    public function bulkDelete(Request $request)
    {
        // In a real application, this would delete multiple users
        return response()->json(['message' => 'Users deleted successfully']);
    }
}
