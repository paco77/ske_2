<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\HomeVideo;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HomeVideoController extends Controller
{
    public function edit()
    {
        $setting = HomeVideo::firstOrCreate(['id' => 1], [
            'title' => 'Conoce Más Sobre Nosotros',
            'description' => 'Descubre cómo nuestras soluciones pueden transformar tu empresa. Ofrecemos los mejores componentes del mercado.',
            'youtube_url' => '',
        ]);

        return Inertia::render('Admin/HomeVideo/Edit', [
            'setting' => $setting
        ]);
    }

    public function update(Request $request)
    {
        $setting = HomeVideo::firstOrCreate(['id' => 1]);

        $data = $request->validate([
            'title' => 'nullable|string|max:255',
            'description' => 'nullable|string',
            'youtube_url' => 'nullable|url|max:255',
        ]);

        $setting->update($data);

        return redirect()->back()->with('success', 'Sección de video actualizada correctamente.');
    }
}
