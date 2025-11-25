<?php

namespace App\Http\Controllers;

use App\Models\HomeFaq;
use Illuminate\Http\Request;
use Inertia\Inertia;

class HomeFaqController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $homeFaq= HomeFaq::latest()->paginate(10);
        return Inertia::render('home-faq/Index',[
            'homeFaq'=> $homeFaq
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('home-faq/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'question' => 'required',
            'answer' => 'required',
            'is_active' => ['required', 'boolean']
        ]);
        HomeFaq::create($validated);
        return redirect()->route('home-faq.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(HomeFaq $homeFaq)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(HomeFaq $homeFaq)
    {
        return Inertia::render('home-faq/Edit',[
            'homeFaq'=>$homeFaq
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, HomeFaq $homeFaq)
    {
         $validated = $request->validate([
            'question' => 'required',
            'answer' => 'required',
            'is_active' => ['required', 'boolean']
        ]);
        $homeFaq->update($validated);
        return redirect()->route('home-faq.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(HomeFaq $homeFaq)
    {
        $homeFaq->delete();
        return redirect()->route('home-faq.index');
    }
}
