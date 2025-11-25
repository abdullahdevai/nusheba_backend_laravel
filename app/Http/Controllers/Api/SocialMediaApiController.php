<?php

namespace App\Http\Controllers\Api;

use App\Models\SocialMedia;
use App\Traits\ApiResponses;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class SocialMediaApiController extends Controller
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

            $query = SocialMedia::latest();

            $socials = $query->paginate($perPage)->appends($request->all());

            return $this->ok(
                'Social media list fetched successfully',
                $socials->items()
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }

    public function show($id)
    {
        try {
            $social = SocialMedia::find($id);

            if (!$social) {
                return $this->error(
                    'Social media item not found',
                    404
                );
            }

            return $this->ok(
                'Social media item fetched successfully',
                $social
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }
}
