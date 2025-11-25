<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ServiceController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $services = Service::latest()->paginate(10);
        return Inertia::render('service/Index', [
            'services' => $services
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('service/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'key' => ['required', 'string','max:255'],
            'title'=> ['required','string','max:255'],
            'lists' => ['nullable','array'],
            'lists.*'=> ['required_with:lists','string','max:255'],
            'price_text'=> ['required','string','max:255'],
            'price_amount'=> ['required','numeric'],
            'link'=> ['nullable','url'],
            'is_active'=> ['required','boolean']
        ]);
        Service::create($validated);
        return redirect()->route('service.index')->with('message', 'Stored Successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(Service $service)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id)
    {

        return Inertia::render('service/Edit', [
            'services' => Service::findOrFail($id)
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $service = Service::findOrFail($id);

        $validated = $request->validate([
            'key' => ['required', 'string','max:255'],
            'title'=> ['required','string','max:255'],
            'lists' => ['nullable','array'],
            'lists.*'=> ['required_with:lists','string','max:255'],
            'price_text'=> ['required','string','max:255'],
            'price_amount'=> ['required','numeric'],
            'link'=> ['nullable','url'],
            'is_active'=> ['required','boolean']
        ]);

        $service->update($validated);

        return to_route('service.index')->with('success', 'Data Updated Successfully');

    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $service = Service::findOrFail($id);
        $service->delete();
        return to_route('service.index')->with('message', 'Service Deleted Successfully');
    }
}
