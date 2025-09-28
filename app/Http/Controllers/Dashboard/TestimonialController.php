<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Http\Requests\TestimonialStoreRequest;
use App\Http\Requests\TestimonialUpdateRequest;
use App\Http\Resources\TestimonialResource;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use Illuminate\Validation\ValidationException;

class TestimonialController extends Controller
{
    private const LOGO_STORAGE_PATH = 'testimonials/logos';
    private const MAX_LOGO_SIZE = 2048; // KB
    private const ALLOWED_LOGO_TYPES = ['jpeg', 'png', 'jpg', 'gif'];

    /**
     * Display a listing of testimonials
     */
    public function index(): JsonResponse
    {
        try {
            $testimonials = Testimonial::orderBy('created_at', 'desc')->get();
            
            $this->logApiCall('Testimonials API called', [
                'count' => $testimonials->count()
            ]);
            
            return $this->successResponse([
                'data' => TestimonialResource::collection($testimonials),
                'count' => $testimonials->count()
            ]);
        } catch (\Exception $e) {
            $this->logError('Testimonials API error', $e);
            return $this->errorResponse('Error fetching testimonials', 500);
        }
    }


    /**
     * Store a newly created testimonial
     */
    public function store(TestimonialStoreRequest $request)
    {
        $this->logApiCall('TestimonialController: Store method called', [
            'request_data' => $request->except(['client_logo']),
            'has_file' => $request->hasFile('client_logo')
        ]);

        try {
            $testimonial = $this->createTestimonial($request);
            
            $this->logApiCall('TestimonialController: Testimonial created successfully', [
                'testimonial_id' => $testimonial->id,
                'client_name' => $testimonial->client_name
            ]);

            // Check if request expects JSON response (API)
            if ($request->expectsJson()) {
                return $this->successResponse([
                    'message' => 'Testimonial added successfully!',
                    'testimonial' => new TestimonialResource($testimonial)
                ], 201);
            }

            // Return redirect for web requests (Blade)
            return redirect()->route('admin.testimonials.index')
                ->with('success', 'تم إنشاء الشهادة بنجاح! 🎉');
        } catch (\Exception $e) {
            $this->logError('TestimonialController: Store error', $e);
            
            // Check if request expects JSON response (API)
            if ($request->expectsJson()) {
                return $this->errorResponse('Error creating testimonial', 500);
            }

            // Return redirect with error for web requests (Blade)
            return redirect()->back()
                ->with('error', 'حدث خطأ أثناء إنشاء الشهادة. يرجى المحاولة مرة أخرى.')
                ->withInput();
        }
    }

    /**
     * Create testimonial with logo handling
     */
    private function createTestimonial(TestimonialStoreRequest $request): Testimonial
    {
        $data = $request->validated();
        
        if ($request->hasFile('client_logo')) {
            $data['client_logo'] = $this->uploadLogo($request->file('client_logo'));
        }

        return Testimonial::create($data);
    }

    /**
     * Upload logo file
     */
    private function uploadLogo($file): string
    {
        $logoPath = $file->store(self::LOGO_STORAGE_PATH, 'public');
        
        $this->logApiCall('TestimonialController: Logo uploaded', [
            'path' => $logoPath
        ]);
        
        return $logoPath;
    }

    /**
     * Display the specified testimonial
     */
    public function show(Testimonial $testimonial): JsonResponse
    {
        return $this->successResponse([
            'testimonial' => new TestimonialResource($testimonial)
        ]);
    }

    /**
     * Update the specified testimonial
     */
    public function update(TestimonialUpdateRequest $request, Testimonial $testimonial)
    {
        try {
            $this->updateTestimonial($request, $testimonial);

            // Check if request expects JSON response (API)
            if ($request->expectsJson()) {
                return $this->successResponse([
                    'message' => 'Testimonial updated successfully',
                    'testimonial' => new TestimonialResource($testimonial->fresh())
                ]);
            }

            // Return redirect for web requests (Blade)
            return redirect()->route('admin.testimonials.index')
                ->with('success', 'تم تحديث الشهادة بنجاح! ✨');
        } catch (\Exception $e) {
            $this->logError('TestimonialController: Update error', $e);
            
            // Check if request expects JSON response (API)
            if ($request->expectsJson()) {
                return $this->errorResponse('Error updating testimonial', 500);
            }

            // Return redirect with error for web requests (Blade)
            return redirect()->back()
                ->with('error', 'حدث خطأ أثناء تحديث الشهادة. يرجى المحاولة مرة أخرى.')
                ->withInput();
        }
    }

    /**
     * Update testimonial with logo handling
     */
    private function updateTestimonial(TestimonialUpdateRequest $request, Testimonial $testimonial): void
    {
        $data = $request->validated();

        if ($request->hasFile('client_logo')) {
            $this->deleteOldLogo($testimonial->client_logo);
            $data['client_logo'] = $this->uploadLogo($request->file('client_logo'));
        }

        $testimonial->update($data);
    }

    /**
     * Delete old logo if exists
     */
    private function deleteOldLogo(?string $oldLogoPath): void
    {
        if ($oldLogoPath) {
            Storage::disk('public')->delete($oldLogoPath);
        }
    }

    /**
     * Remove the specified testimonial
     */
    public function destroy(Testimonial $testimonial)
    {
        try {
            $this->deleteOldLogo($testimonial->client_logo);
            $testimonial->delete();
            
            // Check if request expects JSON response (API)
            if (request()->expectsJson()) {
                return $this->successResponse([
                    'message' => 'Testimonial deleted successfully'
                ]);
            }

            // Return redirect for web requests (Blade)
            return redirect()->route('admin.testimonials.index')
                ->with('success', 'تم حذف الشهادة بنجاح! 🗑️');
        } catch (\Exception $e) {
            $this->logError('TestimonialController: Delete error', $e);
            
            // Check if request expects JSON response (API)
            if (request()->expectsJson()) {
                return $this->errorResponse('Error deleting testimonial', 500);
            }

            // Return redirect with error for web requests (Blade)
            return redirect()->back()
                ->with('error', 'حدث خطأ أثناء حذف الشهادة. يرجى المحاولة مرة أخرى.');
        }
    }


    /**
     * Get testimonials analytics
     */
    public function analytics(): JsonResponse
    {
        try {
            $analytics = [
                'total_testimonials' => Testimonial::count(),
                'average_rating' => round(Testimonial::avg('rating'), 2),
                'rating_distribution' => $this->getRatingDistribution(),
                'recent_testimonials' => TestimonialResource::collection($this->getRecentTestimonials())
            ];
            
            return $this->successResponse($analytics);
        } catch (\Exception $e) {
            $this->logError('TestimonialController: Analytics error', $e);
            return $this->errorResponse('Error fetching analytics', 500);
        }
    }


    /**
     * Get rating distribution
     */
    private function getRatingDistribution()
    {
        return Testimonial::selectRaw('rating, COUNT(*) as count')
            ->groupBy('rating')
            ->orderBy('rating', 'desc')
            ->get();
    }

    /**
     * Get recent testimonials
     */
    private function getRecentTestimonials()
    {
        return Testimonial::orderBy('created_at', 'desc')
            ->limit(5)
            ->get();
    }

    /**
     * Success response helper
     */
    private function successResponse(array $data, int $statusCode = 200): JsonResponse
    {
        return response()->json(array_merge(['success' => true], $data), $statusCode);
    }

    /**
     * Error response helper
     */
    private function errorResponse(string $message, int $statusCode = 400): JsonResponse
    {
        return response()->json([
            'success' => false,
            'message' => $message
        ], $statusCode);
    }


    /**
     * Log API call
     */
    private function logApiCall(string $message, array $context = []): void
    {
        Log::info($message, $context);
    }

    /**
     * Log error
     */
    private function logError(string $message, \Exception $exception): void
    {
        Log::error($message, [
            'error' => $exception->getMessage(),
            'trace' => $exception->getTraceAsString()
        ]);
    }
}
