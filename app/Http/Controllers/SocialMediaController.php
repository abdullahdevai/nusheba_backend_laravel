<?php

namespace App\Http\Controllers;

use App\Models\SocialMedia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class SocialMediaController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $socialMedia=SocialMedia::latest()->paginate(10);

        return Inertia::render('social-media/Index',[
            'socialMedia'=>$socialMedia
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('social-media/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title'=> ['required','string','max:255'],
            'icon'=> ['nullable','image','max:2048'],
            'link'=> ['required', 'url'],
            'is_active'=>['required','boolean']
        ]);

        $iconpath=null;
        if($request->hasFile('icon')){
            $iconpath =$request->file('icon')->store('logos','public');            
        }
        SocialMedia::Create([
            'title' => $request->title,
            'icon'=>$iconpath,
            'link'=>$request->link,
            'is_active'=>$request->is_active
        ]);

        return redirect()->route('social-media.index')->with('message', 'Data Stored Successfully');



    }

    
    public function edit($id)
    {
        $socialMedia=SocialMedia::findOrFail($id);
        return Inertia::render('social-media/Edit',[
            'socialMedia'=>$socialMedia
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $socialMedia = SocialMedia::findOrFail($id);

        $request->validate([
            'title'=> ['required','string','max:255'],
            'icon'=> ['nullable','image','max:2048'],
            'link'=> ['required', 'url'],
            'is_active'=>['required','boolean']
        ]);

        $iconpath=$socialMedia->icon;

        if($request->hasFile('icon')){
            $iconpath = $request->file('icon')->store('logos', 'public');

            if($socialMedia->icon){
                Storage::disk('public')->delete($socialMedia->icon);
            }
        }

        $socialMedia->update([
            'title' => $request->title,
            'icon'=>$iconpath,
            'link'=>$request->link,
            'is_active'=>$request->is_active
        ]);

        return to_route('social-media.index')->with('message','Data Updated Successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $socialMedia=SocialMedia::findOrFail($id);

        if($socialMedia->icon){
            Storage::disk('public')->delete($socialMedia->icon);
        }
        $socialMedia->delete();

        return to_route('social-media.index')->with('message','Deleted Successfully');
    }
}