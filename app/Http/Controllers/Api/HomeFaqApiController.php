<?php

namespace App\Http\Controllers\Api;

use App\Models\HomeFaq;
use App\Traits\ApiResponses;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class HomeFaqApiController extends Controller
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

            $query = HomeFaq::latest();

            $faqs = $query->paginate($perPage)->appends($request->all());

            return $this->ok(
                'FAQ list fetched successfully',
                $faqs->items()
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }

    public function show($id)
    {
        try {
            $faq = HomeFaq::find($id);

            if (!$faq) {
                return $this->error(
                    'FAQ not found',
                    404
                );
            }

            return $this->ok(
                'FAQ fetched successfully',
                $faq
            );

        } catch (\Exception $e) {
            return $this->error($e->getMessage());
        }
    }
}
