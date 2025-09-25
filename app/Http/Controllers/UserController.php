<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UserController extends Controller
{
    public function index()
    {
        $users = [
            ['name' => 'Alice Johnson', 'email' => 'alice@example.com'],
            ['name' => 'Bob Smith', 'email' => 'bob@example.com'],
            ['name' => 'Carol Davis', 'email' => 'carol@example.com'],
            ['name' => 'David Wilson', 'email' => 'david@example.com'],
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