<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\CallToAction;
use Illuminate\Http\Request;

class CallToActionController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $callAction = CallToAction::latest()->paginate(10);
        return Inertia::render('callAction/Index',[
            'callAction'=> $callAction
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('callAction/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title'=>['required','string'],
            'details'=>['required','string'],
            'phone'=>['required','string'],
            'email'=>['required','email','unique:call_to_actions,email']
        ]);
        CallToAction::Create([
            'title'=>$request->title,
            'details'=>$request->details,
            'phone'=>$request->phone,
            'email'=>$request->email
        ]);
        return redirect()->route('callAction.index')->with('message','Data Stored Successfully');
    }

    /**
     * Display the specified resource.
     */
    public function show(CallToAction $callToAction)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id)
    {
        $callAction = CallToAction::findOrFail($id);
        return Inertia::render('callAction/Edit', [
            'callAction' => $callAction
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $request->validate([
            'title'=>['required','string'],
            'details'=>['required','string'],
            'phone'=>['required','string'],
            'email'=>['required','email','unique:call_to_actions,email,'.$id]
        ]);
        $callAction = CallToAction::findOrFail($id);
        $callAction->update([
            'title'=>$request->title,
            'details'=>$request->details,
            'phone'=>$request->phone,
            'email'=>$request->email    
        ]); 
        return redirect()->route('callAction.index')->with('message','Data Updated Successfully');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $callAction = CallToAction::findOrFail($id);
        $callAction->delete();
        return redirect()->route('callAction.index')->with('message','Data Deleted Successfully');
    }
}
