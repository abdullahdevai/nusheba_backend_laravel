<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\OwnerInfo;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class OwnerInfoController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $ownerInfo = OwnerInfo::latest()->paginate(10);

        return Inertia::render('ownerInfo/Index', [
            'ownerInfo' => $ownerInfo
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('ownerInfo/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => ['required', 'string'],
            'avatar' => ['nullable', 'image', 'max:2048'],
            'title' => ['required', 'string'],
            'speech' => ['nullable', 'string']
        ]);

        $avatarPath = null;

        if ($request->hasFile('avatar')) {
            $avatarPath = $request->file('avatar')->store('avatar', 'public');
        }

        OwnerInfo::create([
            'name' => $request->name,
            'avatar' => $avatarPath,
            'title' => $request->title,
            'speech' => $request->speech
        ]);

        return redirect()->route('ownerInfo.index')->with('message', 'Data stored successfully.');
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit($id)
    {
        $ownerInfo = OwnerInfo::findOrFail($id);

        return Inertia::render('ownerInfo/Edit', [
            'ownerInfo' => $ownerInfo
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, $id)
    {
        $ownerInfo = OwnerInfo::findOrFail($id);

        $request->validate([
            'name' => ['required', 'string'],
            'avatar' => ['nullable', 'image', 'max:2048'],
            'title' => ['required', 'string'],
            'speech' => ['nullable', 'string']
        ]);

        $avatarPath = $ownerInfo->avatar;

        if ($request->hasFile('avatar')) {
            $avatarPath = $request->file('avatar')->store('avatar', 'public');

            if ($ownerInfo->avatar) {
                Storage::disk('public')->delete($ownerInfo->avatar);
            }
        }

        $ownerInfo->update([
            'name' => $request->name,
            'avatar' => $avatarPath,
            'title' => $request->title,
            'speech' => $request->speech,
        ]);

        return to_route('ownerInfo.index')->with('message', 'Data updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy($id)
    {
        $ownerInfo = OwnerInfo::findOrFail($id);

        if ($ownerInfo->avatar) {
            Storage::disk('public')->delete($ownerInfo->avatar);
        }

        $ownerInfo->delete();

        return redirect()->route('ownerInfo.index')->with('message', 'Data deleted successfully.');
    }
}
