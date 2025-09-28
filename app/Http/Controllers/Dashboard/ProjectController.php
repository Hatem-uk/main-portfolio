<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Http\Requests\ProjectStoreRequest;
use App\Http\Requests\ProjectUpdateRequest;
use App\Http\Resources\ProjectResource;
use App\Models\Project;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;
use Inertia\Inertia;

class ProjectController extends Controller
{
    private const GALLERY_STORAGE_PATH = 'projects/gallery';
    private const MAX_GALLERY_SIZE = 2048; // KB
    private const ALLOWED_GALLERY_TYPES = ['jpeg', 'png', 'jpg', 'gif'];
    /**
     * Display a listing of the resource.
     */
    public function index(): JsonResponse
    {
        try {
        $projects = Project::published()
            ->ordered()
            ->get();

            $this->logApiCall('Projects API called', [
                'count' => $projects->count()
            ]);

            return $this->successResponse([
                'data' => ProjectResource::collection($projects),
                'count' => $projects->count()
            ]);
        } catch (\Exception $e) {
            $this->logError('Projects API error', $e);
            return $this->errorResponse('Error fetching projects', 500);
        }
    }


    /**
     * Store a newly created resource in storage.
     */
    public function store(ProjectStoreRequest $request)
    {
        $this->logApiCall('ProjectController: Store method called', [
            'request_data' => $request->except(['gallery']),
            'has_files' => $request->hasFile('gallery')
        ]);

        try {
            $project = $this->createProject($request);
            
            $this->logApiCall('ProjectController: Project created successfully', [
                'project_id' => $project->id,
                'title' => $project->title
            ]);

            // Check if request expects JSON response (API)
            if ($request->expectsJson()) {
                return $this->successResponse([
                    'message' => 'Project created successfully!',
                    'project' => new ProjectResource($project)
                ], 201);
            }

            // Return redirect for web requests (Blade)
            return redirect()->route('admin.projects.index')
                ->with('success', 'تم إنشاء المشروع بنجاح! 🚀');
        } catch (\Exception $e) {
            $this->logError('ProjectController: Store error', $e);
            
            // Check if request expects JSON response (API)
            if ($request->expectsJson()) {
                return $this->errorResponse('Error creating project', 500);
            }

            // Return redirect with error for web requests (Blade)
            return redirect()->back()
                ->with('error', 'حدث خطأ أثناء إنشاء المشروع. يرجى المحاولة مرة أخرى.')
                ->withInput();
        }
    }

    /**
     * Display the specified resource.
     */
    public function show($slug): JsonResponse
    {
        try {
        $project = Project::where('slug', $slug)->published()->first();

        if (!$project) {
                return $this->errorResponse('Project not found', 404);
            }

            return $this->successResponse([
                'project' => new ProjectResource($project)
            ]);
        } catch (\Exception $e) {
            $this->logError('ProjectController: Show error', $e);
            return $this->errorResponse('Error fetching project', 500);
        }
    }


    /**
     * Update the specified resource in storage.
     */
    public function update(ProjectUpdateRequest $request, Project $project)
    {
        $this->logApiCall('ProjectController: Update method called', [
            'project_id' => $project->id,
            'request_data' => $request->except(['gallery']),
            'has_files' => $request->hasFile('gallery')
        ]);

        try {
            $this->updateProject($request, $project);

            $this->logApiCall('ProjectController: Project updated successfully', [
                'project_id' => $project->id,
                'title' => $project->title
            ]);

            // Check if request expects JSON response (API)
            if ($request->expectsJson()) {
                return $this->successResponse([
                    'message' => 'Project updated successfully',
                    'project' => new ProjectResource($project->fresh())
                ]);
            }

            // Return redirect for web requests (Blade)
            return redirect()->route('admin.projects.index')
                ->with('success', 'تم تحديث المشروع بنجاح! ✨');
        } catch (\Exception $e) {
            $this->logError('ProjectController: Update error', $e);
            
            // Check if request expects JSON response (API)
            if ($request->expectsJson()) {
                return $this->errorResponse('Error updating project', 500);
            }

            // Return redirect with error for web requests (Blade)
            return redirect()->back()
                ->with('error', 'حدث خطأ أثناء تحديث المشروع. يرجى المحاولة مرة أخرى.')
                ->withInput();
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Project $project)
    {
        try {
            $this->deleteProjectWithGallery($project);
            
            $this->logApiCall('ProjectController: Project deleted successfully', [
                'project_id' => $project->id,
                'title' => $project->title
            ]);

            // Check if request expects JSON response (API)
            if (request()->expectsJson()) {
                return $this->successResponse([
                    'message' => 'Project deleted successfully'
                ]);
            }

            // Return redirect for web requests (Blade)
            return redirect()->route('admin.projects.index')
                ->with('success', 'تم حذف المشروع بنجاح! 🗑️');
        } catch (\Exception $e) {
            $this->logError('ProjectController: Delete error', $e);
            
            // Check if request expects JSON response (API)
            if (request()->expectsJson()) {
                return $this->errorResponse('Error deleting project', 500);
            }

            // Return redirect with error for web requests (Blade)
            return redirect()->back()
                ->with('error', 'حدث خطأ أثناء حذف المشروع. يرجى المحاولة مرة أخرى.');
        }
    }

    /**
     * Get featured projects
     */
    public function featured(): JsonResponse
    {
        try {
        $projects = Project::featured()
            ->published()
            ->ordered()
            ->get();

            return $this->successResponse([
                'data' => ProjectResource::collection($projects),
                'count' => $projects->count()
            ]);
        } catch (\Exception $e) {
            $this->logError('ProjectController: Featured projects error', $e);
            return $this->errorResponse('Error fetching featured projects', 500);
        }
    }

    /**
     * Get projects by technology
     */
    public function byTechnology($technology): JsonResponse
    {
        try {
        $projects = Project::published()
            ->whereJsonContains('technologies', $technology)
            ->ordered()
            ->get();

            return $this->successResponse([
                'data' => ProjectResource::collection($projects),
                'count' => $projects->count(),
                'technology' => $technology
            ]);
        } catch (\Exception $e) {
            $this->logError('ProjectController: By technology error', $e);
            return $this->errorResponse('Error fetching projects by technology', 500);
        }
    }

    /**
     * Get all technologies used across projects
     */
    public function technologies(): JsonResponse
    {
        try {
        $technologies = Project::published()
            ->pluck('technologies')
            ->flatten()
            ->unique()
            ->sort()
            ->values();

            return $this->successResponse([
                'data' => $technologies,
                'count' => $technologies->count()
            ]);
        } catch (\Exception $e) {
            $this->logError('ProjectController: Technologies error', $e);
            return $this->errorResponse('Error fetching technologies', 500);
        }
    }

     

    /**
     * Create project with gallery handling
     */
    private function createProject(ProjectStoreRequest $request): Project
    {
        $data = $request->validated();
        
        if ($request->hasFile('gallery')) {
            $data['gallery'] = $this->uploadGallery($request->file('gallery'));
        }

        return Project::create($data);
    }

    /**
     * Update project with gallery handling
     */
    private function updateProject(ProjectUpdateRequest $request, Project $project): void
    {
        $data = $request->validated();

        // Handle gallery uploads - merge existing and new images
        $existingGallery = $request->input('existing_gallery', []);
        $newGalleryPaths = [];
        
        if ($request->hasFile('gallery')) {
            $newGalleryPaths = $this->uploadGallery($request->file('gallery'));
        }
        
        // Combine existing and new gallery images
        $data['gallery'] = array_merge($existingGallery, $newGalleryPaths);
        
        // Handle deletion of removed gallery images
        if ($request->has('removed_gallery')) {
            $this->deleteGalleryImages($request->input('removed_gallery', []));
        }

        $project->update($data);
    }

    /**
     * Upload gallery files
     */
    private function uploadGallery(array $files): array
    {
        $galleryPaths = [];
        foreach ($files as $file) {
            $galleryPaths[] = $file->store(self::GALLERY_STORAGE_PATH, 'public');
        }
        return $galleryPaths;
    }

    /**
     * Delete project and its gallery
     */
    private function deleteProjectWithGallery(Project $project): void
    {
        if ($project->gallery) {
            $this->deleteGalleryImages($project->gallery);
        }
        $project->delete();
    }

    /**
     * Delete gallery images
     */
    private function deleteGalleryImages(array $images): void
    {
        foreach ($images as $image) {
            Storage::disk('public')->delete($image);
        }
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