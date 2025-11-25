<?php

namespace App\Http\Controllers\Api;

use App\Models\ContactMessage;
use App\Traits\ApiResponses;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class ContactMessageApiController extends Controller
{
    use ApiResponses;

    /**
     * List messages with pagination
     */
    public function index(Request $request)
    {
        $request->validate([
            'per_page' => ['nullable', 'numeric', 'min:1', 'max:100'],
            'page'     => ['nullable', 'numeric', 'min:1'],
        ]);

        try {
            $perPage = $request->query('per_page', 10);

            $query = ContactMessage::latest();

            $messages = $query->paginate($perPage)->appends($request->all());

            return $this->ok(
                'Messages fetched successfully',
                $messages->items()
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }

    /**
     * Show a single message
     */
    public function show($id)
    {
        try {
            $message = ContactMessage::find($id);

            if (!$message) {
                return $this->error(
                    'Message not found',
                    404
                );
            }

            return $this->ok(
                'Message fetched successfully',
                $message
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }

    /**
     * Store a new message
     */
    public function store(Request $request)
    {
        try {
            $validated = $request->validate([
                'name'    => 'required|string|max:255',
                'email'   => 'required|email|max:255',
                'message' => 'required|string',
            ]);

            $message = ContactMessage::create($validated + [
                'is_read' => false,
            ]);

            return $this->ok(
                'Message created successfully',
                $message
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }

    /**
     * Mark message as read
     */
    public function markRead($id)
    {
        try {
            $message = ContactMessage::find($id);

            if (!$message) {
                return $this->error('Message not found', 404);
            }

            $message->update(['is_read' => true]);

            return $this->ok(
                'Marked as read successfully',
                $message
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }

    /**
     * Mark message as unread
     */
    public function markUnread($id)
    {
        try {
            $message = ContactMessage::find($id);

            if (!$message) {
                return $this->error('Message not found', 404);
            }

            $message->update(['is_read' => false]);

            return $this->ok(
                'Marked as unread successfully',
                $message
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }

    /**
     * Save a reply to a message
     */
    public function reply(Request $request, $id)
    {
        try {
            $validated = $request->validate([
                'reply' => 'required|string',
            ]);

            $message = ContactMessage::find($id);

            if (!$message) {
                return $this->error('Message not found', 404);
            }

            $message->update([
                'reply' => $validated['reply'],
            ]);

            return $this->ok(
                'Reply saved successfully',
                $message
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }

    /**
     * Delete a message
     */
    public function destroy($id)
    {
        try {
            $message = ContactMessage::find($id);

            if (!$message) {
                return $this->error('Message not found', 404);
            }

            $message->delete();

            return $this->ok('Message deleted successfully');

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }
}
