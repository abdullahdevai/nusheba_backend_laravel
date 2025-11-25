<?php

namespace App\Http\Controllers\Api;

use App\Models\OwnerInfo;
use App\Traits\ApiResponses;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class OwnerInfoApiController extends Controller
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

            $query = OwnerInfo::latest();

            $ownerInfo = $query->paginate($perPage)->appends($request->all());

            return $this->ok(
                'Owner information fetched successfully',
                $ownerInfo->items()
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }

    public function show($id)
    {
        try {
            $ownerInfo = OwnerInfo::find($id);

            if (!$ownerInfo) {
                return $this->error(
                    'Owner information not found',
                    404
                );
            }

            return $this->ok(
                'Owner information fetched successfully',
                $ownerInfo
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }
}
