<?php

namespace App\Http\Controllers;

use App\Models\Service;
use App\Models\ServiceDetails;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ServiceDetailsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $serviceDetails= ServiceDetails::with('service')->latest()->paginate(10);
        $services=Service::all();
        return Inertia::render('service-detail/Index',[
            'serviceDetails'=>$serviceDetails,
            'services'=> $services
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $services= Service::all([
            'id','title'
        ]);
        return Inertia::render('service-detail/Create',[
            'services'=> $services
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'service_id' => ['required', 'exists:services,id'],
            'title'=>['required','string','max:255'],
            'lists'=>['required','array'],
            'price_amount'=> ['nullable','numeric'],
            'price_text'=> ['nullable','string','max:255'],
            'price_full_text'=> ['nullable','string','max:255'],
            'caption'=> ['nullable','string','max:255'],
            'is_active'=> ['required','boolean']
        ]);
        ServiceDetails::create($validated);
        return redirect()->route('service-detail.index')->with('message', 'Stored Successfully');   
    }

    /**
     * Display the specified resource.
     */
    public function show(ServiceDetails $serviceDetails)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(ServiceDetails $serviceDetails)
    {
        $services= Service::all([
            'id','title'
        ]);
        return Inertia::render('service-detail/Edit',[
            'serviceDetails'=>$serviceDetails,
            'services'=> $services
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, ServiceDetails $serviceDetails)
    {
        $validated = $request->validate([
            'service_id' => ['required', 'exists:services,id'],
            'title'=>['required','string','max:255'],
            'lists'=>['required','array'],
            'price_amount'=> ['nullable','numeric'],
            'price_text'=> ['nullable','string','max:255'],
            'price_full_text'=> ['nullable','string','max:255'],
            'caption'=> ['nullable','string','max:255'],
            'is_active'=> ['required','boolean']
        ]);
        $serviceDetails->update($validated);
        return redirect()->route('service-detail.index')->with('message', 'Updated Successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(ServiceDetails $serviceDetails)
    {
        $serviceDetails->delete();
        return redirect()->route('service-detail.index')->with('message', 'Deleted Successfully');  
    }
}
