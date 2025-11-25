<?php

namespace App\Http\Controllers\Api;

use App\Models\Service;
use App\Traits\ApiResponses;
use Illuminate\Http\Request;
use App\Models\ServiceDetails;
use Illuminate\Support\Facades\Log;
use App\Http\Controllers\Controller;

class ServiceDetailsApiController extends Controller
{

    use ApiResponses;

    public function index(Request $request)
    {
        $request->validate([
            'per_page' => ['nullable', 'numeric', 'min:1', 'max:100'],
            'page' => ['nullable', 'numeric', 'min:1'],
            'service_id' => ['nullable', 'numeric', 'exists:services,id'],
        ]);

        try {
            $perPage = $request->query('per_page', 10);

            $query = ServiceDetails::with('service')->latest();

            if ($request->service_id) {
                $query->where('service_id', $request->service_id);
            }

            $serviceDetails = $query->paginate($perPage)->appends($request->all());

            return $this->ok(
                'Service details fetched successfully',
                
                    $serviceDetails->items(),
                
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }

    public function show($id)
    {
        try {
            $serviceDetails = ServiceDetails::with('service')->find($id);
            if (!$serviceDetails) {
                return $this->error(
                    'Service Details Not Found',
                    404
                );
            }
            return $this->ok(
                'Service Details Fetched successfully',
                $serviceDetails
            );
        } catch (\Exception $e) {

            return $this->error($e->getMessage());
        }

    }


}
