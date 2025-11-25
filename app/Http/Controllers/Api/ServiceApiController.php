<?php

namespace App\Http\Controllers\Api;

use App\Models\Service;
use App\Traits\ApiResponses;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class ServiceApiController extends Controller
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

            $query = Service::latest();

            $services = $query->paginate($perPage)->appends($request->all());

            return $this->ok(
                'Service details fetched successfully',
                $services->items()
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }

    public function show($id)
    {
        try {
            $service = Service::find($id);

            if (!$service) {
                return $this->error(
                    'Service not found',
                    404
                );
            }

            return $this->ok(
                'Service fetched successfully',
                $service
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }
}
