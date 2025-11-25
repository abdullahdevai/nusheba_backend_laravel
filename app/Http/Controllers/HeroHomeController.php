<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\HeroHome;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class HeroHomeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $heroHomes = HeroHome::latest()->paginate(10);
        return Inertia::render('heroHome/Index', [
            'heroHomes' => $heroHomes
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('heroHome/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => ['required', 'string'],
            'description' => ['nullable', 'string'],
            'image' => ['nullable', 'image', 'max:2048']
        ]);

        $imagePath = null;
        if ($request->hasFile('image')) {
            $imagePath = $request->file('image')->store('hero_images', 'public');
        }

        HeroHome::create([
            'title' => $request->title,
            'description' => $request->description,
            'image' => $imagePath
        ]);

        return redirect()->route('heroHome.index')->with('message', 'Hero Home Created Successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(HeroHome $heroHome)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id)
    {
        $heroHome = HeroHome::findOrFail($id);
        return Inertia::render('heroHome/Edit', [
            'heroHome' => $heroHome
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
       $request->validate([
            'title' => ['required', 'string'],
            'description' => ['nullable', 'string'],
            'image' => ['nullable', 'image', 'max:2048']
       ]);
         $heroHome = HeroHome::findOrFail($id);
            $imagePath = $heroHome->image;
            if ($request->hasFile('image')) {
                $imagePath = $request->file('image')->store('hero_images', 'public');
            }
        $heroHome->update([
            'title' => $request->title,
            'description' => $request->description,
            'image' => $imagePath
        ]);
        return redirect()->route('heroHome.index')->with('message', 'Hero Home Updated Successfully');

        
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $heroHome = HeroHome::findOrFail($id);
        if ($heroHome->image) {
            Storage::disk('public')->delete($heroHome->image);
        }
        $heroHome->delete();
        return redirect()->route('heroHome.index')->with('message', 'Hero Home Deleted Successfully');
    
    }
}
