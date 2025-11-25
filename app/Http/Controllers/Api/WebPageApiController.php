<?php

namespace App\Http\Controllers\Api;

use App\Models\Webpage;
use App\Traits\ApiResponses;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class WebpageApiController extends Controller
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

            $query = Webpage::latest();

            $pages = $query->paginate($perPage)->appends($request->all());

            return $this->ok(
                'Webpages fetched successfully',
                $pages->items()
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }

    public function show($id)
    {
        try {
            $page = Webpage::find($id);

            if (!$page) {
                return $this->error(
                    'Webpage not found',
                    404
                );
            }

            return $this->ok(
                'Webpage fetched successfully',
                $page
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }
}
