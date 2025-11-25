<?php

namespace App\Http\Controllers;

use App\Models\Faq;
use App\Models\Service;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FaqController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $faqs=Faq::with('service')->latest()->paginate(10);
        return Inertia::render('faq/Index', [
            'faqs' => $faqs
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $services=Service::all([
            'id','key','title'
        ]);
        return Inertia::render('faq/Create',[
            'services'=>$services
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
         $validated = $request->validate([
            'service_id' => ['required', 'exists:services,id'],
            'question' => ['required', 'string'],
            'answer' => ['required', 'string'],
            'is_active'=> ['required','boolean']
        ]);
        Faq::create($validated);
        return redirect()->route('faq.index')->with('message', 'Stored Successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(Faq $faq)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Faq $faq)
    {
        $services =Service::all([
            'id','key','title'
        ]);
        return Inertia::render('faq/Edit',[
            'faq'=> $faq->load('service'),
            'services'=> $services
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Faq $faq)
    {
        $validated = $request->validate([
            'service_id' => ['required', 'exists:services,id'],
            'question' => ['required', 'string'],
            'answer' => ['required', 'string'],
            'is_active'=> ['required','boolean']
        ]);
        $faq=Faq::findOrFail($faq->id);
        $faq->update($validated);
        return redirect()->route('faq.index')->with('message', 'Updated Successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Faq $faq)
    {
        $faq=Faq::findOrFail($faq->id);
        $faq->delete();
        return redirect()->route('faq.index')->with('message', 'Deleted Successfully');
    }
}
