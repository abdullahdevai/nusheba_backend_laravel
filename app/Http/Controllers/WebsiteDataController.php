<?php

namespace App\Http\Controllers;
use App\Models\WebsiteData;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class WebsiteDataController extends Controller
{

    public function index()
    {
        $websiteData = WebsiteData::latest()->paginate(10);

        return Inertia::render('website-data/Index', [
            'websiteData' => $websiteData,
        ]);
    }


    public function create()
    {
        return Inertia::render('website-data/Create');
    }


    public function store(Request $request)
    {

        $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'tagline' => ['required', 'string', 'max:255'],
            'phones' => ['required', 'array', 'min:1'],
            'phones.*' => ['required', 'string'],
            'emails' => ['required', 'array', 'min:1'],
            'emails.*' => ['required', 'email'],
            'address' => ['required', 'string'],
            'caution' => ['nullable', 'string'],
            'map_url' => ['nullable', 'url'],
            'logo' => ['nullable', 'image', 'max:2048'],
            'url' => ['required', 'url'],
        ]);


        $logoPath = null;
        if ($request->hasFile('logo')) {
            $logoPath = $request->file('logo')->store('logos', 'public');
        }

        WebsiteData::create([
            'name' => $request->name,
            'tagline' => $request->tagline,
            'phones' => $request->phones,
            'emails' => $request->emails,
            'address' => $request->address,
            'caution' => $request->caution,
            'map_url' => $request->map_url,
            'logo' => $logoPath,
            'url' => $request->url,
        ]);

        return to_route('website-data.index')->with('message', 'Website data created successfully.');
    }



    public function edit($id)
    {
        $websiteData = WebsiteData::findOrFail($id);

        return Inertia::render('website-data/Edit', [
            'websiteData' => $websiteData,
        ]);
    }

    public function update(Request $request, $id)
    {
        $websiteData = WebsiteData::findOrFail($id);

        $request->validate([
            'name' => ['required', 'string', 'max:255'],
            'tagline' => ['required', 'string', 'max:255'],
            'phones' => ['required', 'array', 'min:1'],
            'phones.*' => ['required', 'string'],
            'emails' => ['required', 'array', 'min:1'],
            'emails.*' => ['required', 'email'],
            'address' => ['required', 'string'],
            'caution' => ['nullable', 'string'],
            'map_url' => ['nullable', 'url'],
            'logo' => ['nullable', 'image', 'max:2048'],
            'url' => ['required', 'url'],
        ]);

        $filePath = $websiteData->logo;

        if ($request->hasFile('logo') && $request->logo !== null) {
            $file = $request->file('logo');
            $filePath = $file->store('logos', 'public');

            if ($websiteData->logo) {
                Storage::disk('public')->delete($websiteData->logo);
            }
        }

        $websiteData->update([
            'name' => $request->name,
            'tagline' => $request->tagline,
            'phones' => $request->phones,
            'emails' => $request->emails,
            'address' => $request->address,
            'caution' => $request->caution,
            'map_url' => $request->map_url,
            'logo' => $filePath,
            'url' => $request->url,
        ]);

        return to_route('website-data.index')->with('message', 'Website data updated successfully.');
    }



    public function destroy($id)
    {
        $websiteData = WebsiteData::findOrFail($id);

        if ($websiteData->logo) {
            Storage::disk('public')->delete($websiteData->logo);
        }

        $websiteData->delete();

        return to_route('website-data.index')->with('message', 'Website data deleted successfully.');
    }

}