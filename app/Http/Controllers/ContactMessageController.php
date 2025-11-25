<?php

namespace App\Http\Controllers;

use App\Models\ContactMessage;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ContactMessageController extends Controller
{
    public function index(Request $request)
    {
        $messages = ContactMessage::latest()->get();

        $current = null;
        if ($request->id) {
            $current = ContactMessage::find($request->id);
            if ($current && !$current->is_read) {
                $current->update(['is_read' => true]);
            }
        }

        return Inertia::render('contact-message/Index', [
            'messages' => $messages,
            'current' => $current,
        ]);
    }
    public function create()
    {
        return Inertia::render('contact-message/Create');
    }

    public function show(ContactMessage $contact)
    {
        return redirect()->route('contact.index', ['id' => $contact->id]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'message' => 'required|string',
        ]);

        ContactMessage::create($validated + [
            'is_read' => false,
        ]);

        return redirect()->route('contact.index')->with('success', 'Message created successfully.');
    }

    public function delete(ContactMessage $contact)
    {
        $contact->delete();

        return back()->with('success', 'Message deleted.');
    }

    public function markRead(ContactMessage $contact)
    {
        $contact->update(['is_read' => true]);
        return back();
    }

    public function markUnread(ContactMessage $contact)
    {
        $contact->update(['is_read' => false]);
        return back();
    }

    public function reply(Request $request, ContactMessage $contact)
    {
        $request->validate(['reply' => 'required|string']);

        $contact->update([
            'reply' => $request->reply,
        ]);

        return back()->with('success', 'Reply saved.');
    }
}
