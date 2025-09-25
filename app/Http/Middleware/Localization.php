<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\App;
use Illuminate\Support\Facades\URL;

class Localization
{
    public function handle(Request $request, Closure $next)
    {
        // Check if the first segment is a valid locale
        $locale = $request->segment(1);

        if (in_array($locale, ['en', 'ar'])) {
            App::setLocale($locale);
            URL::defaults(['locale' => $locale]);
        } else {
            // Redirect to default locale if no valid locale is provided
            return redirect('/' . App::getFallbackLocale() . '/' . $request->path());
        }

        return $next($request);
    }
}
