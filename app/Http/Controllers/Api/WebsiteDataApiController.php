<?php

namespace App\Http\Controllers\Api;

use App\Models\WebsiteData;
use App\Traits\ApiResponses;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class WebsiteDataApiController extends Controller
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

            $query = WebsiteData::latest();

            $data = $query->paginate($perPage)->appends($request->all());

            return $this->ok(
                'Website data fetched successfully',
                $data->items()
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }

    public function show($id)
    {
        try {
            $item = WebsiteData::find($id);

            if (!$item) {
                return $this->error(
                    'Website data not found',
                    404
                );
            }

            return $this->ok(
                'Website data fetched successfully',
                $item
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }
}
