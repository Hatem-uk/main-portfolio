<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DashboardStatsResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'projects_count' => $this->resource['projects_count'] ?? 0,
            'testimonials_count' => $this->resource['testimonials_count'] ?? 0,
            'featured_projects' => $this->resource['featured_projects'] ?? 0,
            'average_rating' => $this->resource['average_rating'] ?? 0,
            'recent_projects' => $this->resource['recent_projects'] ?? [],
            'recent_testimonials' => $this->resource['recent_testimonials'] ?? [],
            'projects_by_status' => $this->resource['projects_by_status'] ?? [],
            'testimonials_by_rating' => $this->resource['testimonials_by_rating'] ?? [],
            'settings' => $this->resource['settings'] ?? []
        ];
    }

    /**
     * Get additional data that should be returned with the resource array.
     *
     * @return array<string, mixed>
     */
    public function with(Request $request): array
    {
        return [
            'meta' => [
                'version' => '1.0',
                'timestamp' => now()->toISOString(),
            ],
        ];
    }
}