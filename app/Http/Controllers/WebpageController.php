<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Webpage;
use Illuminate\Http\Request;

class WebpageController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $webpages = Webpage::latest()->paginate(10);
        return Inertia::render('webpage/Index', [
            'webpages' => $webpages
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('webpage/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => ['required', 'string'],
            'href' => ['required', 'string']
        ]);
        Webpage::Create([
            'title'=>$request->title,
            'href'=>$request->href
        ]);
        return redirect()->route('webpage.index')->with('success','Data Stored Successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(Webpage $webpage)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
   public function edit(Webpage $webpage)
{
    return Inertia::render('webpage/Edit', [
        'webpage' => $webpage,
    ]);
}


    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $webpages=Webpage::findOrFail($id);
         $request->validate([
            'title' => ['required', 'string'],
            'href' => ['required', 'string']
        ]);
        $webpages->update([
            'title'=>$request->title,
            'href'=>$request->href
        ]);
        return to_route('webpage.index')->with('success','Data Updated Successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $webpages=Webpage::findOrFail($id);
        $webpages->delete();
        return to_route('webpage.index')->with('message','Item Deleted Successfully');
    }
}
