@extends('layouts.app')

@section('content')
<div
    class="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-blue-100 dark:from-gray-800 dark:to-gray-900 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
    <div class="max-w-md w-full space-y-8 text-center transition-all duration-500">
        <!-- Hero Section -->
        <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <div class="mb-6">
                <h1 class="text-4xl font-extrabold text-gray-900 dark:text-white mb-4">{{ __('messages.welcome') }}</h1>
                <p class="text-lg text-gray-600 dark:text-gray-300">
                    {{ __('messages.welcome_description') }}
                </p>
            </div>

            <!-- Get Started Button -->
            <div class="mt-8 ">
                <a href="{{ route('users.index', ['locale' => app()->getLocale()]) }}"
                    class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                    {{ __('messages.get_started') }}
                </a>
            </div>

            <!-- Features -->
            <div class="mt-10 grid grid-cols-2 gap-4">
                <div class="text-center p-4 rounded-lg bg-indigo-50 dark:bg-gray-700 transition-colors duration-200">
                    <svg class="mx-auto h-6 w-6 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                    </svg>
                    <p class="mt-2 text-sm font-medium text-gray-700 dark:text-gray-200">
                        {{ __('messages.user_management') }}</p>
                </div>
                <div class="text-center p-4 rounded-lg bg-indigo-50 dark:bg-gray-700 transition-colors duration-200">
                    <svg class="mx-auto h-6 w-6 text-indigo-600 dark:text-indigo-400" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <p class="mt-2 text-sm font-medium text-gray-700 dark:text-gray-200">
                        {{ __('messages.responsive_design') }}</p>
                </div>
            </div>
        </div>

        <!-- Keyboard Shortcuts Info -->
        <div class="mt-6 text-sm text-gray-500 dark:text-gray-400">
            <p>{!! __('messages.keyboard_shortcuts', [
                'home_key' => '<kbd
                    class="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded">H</kbd>',
                'users_key' => '<kbd
                    class="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded">U</kbd>',
                'theme_key' => '<kbd
                    class="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-200 rounded">T</kbd>'
                ]) !!}</p>
        </div>
    </div>
</div>
@endsection