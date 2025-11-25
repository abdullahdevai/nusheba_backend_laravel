<?php

namespace App\Http\Controllers\Api;

use App\Models\HeroHome;
use App\Traits\ApiResponses;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class HeroHomeApiController extends Controller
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

            $query = HeroHome::latest();

            $heroHome = $query->paginate($perPage)->appends($request->all());

            return $this->ok(
                'Hero home data fetched successfully',
                $heroHome->items()
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }

    public function show($id)
    {
        try {
            $heroHome = HeroHome::find($id);

            if (!$heroHome) {
                return $this->error(
                    'Hero home entry not found',
                    404
                );
            }

            return $this->ok(
                'Hero home entry fetched successfully',
                $heroHome
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }
}
