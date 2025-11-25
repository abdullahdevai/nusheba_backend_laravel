<?php

namespace App\Http\Controllers\Api;

use App\Models\CallToAction;
use App\Traits\ApiResponses;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class CallActionApiController extends Controller
{
    use ApiResponses;

    public function index(Request $request)
    {
        $request->validate([
            'per_page' => ['nullable', 'numeric', 'min:1', 'max:100'],
            'page'     => ['nullable', 'numeric', 'min:1'],
        ]);

        try {
            $perPage = $request->query('per_page', 10);

            $query = CallToAction::latest();

            $callActions = $query->paginate($perPage)->appends($request->all());

            return $this->ok(
                'Call to Action list fetched successfully',
                $callActions->items()
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }

    public function show($id)
    {
        try {
            $callAction = CallToAction::find($id);

            if (!$callAction) {
                return $this->error(
                    'Call To Action not found',
                    404
                );
            }

            return $this->ok(
                'Call To Action fetched successfully',
                $callAction
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }
}
