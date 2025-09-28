<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProjectResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'description' => $this->description,
            'short_description' => $this->short_description,
            'additional_details' => $this->additional_details,
            'technologies' => $this->technologies,
            'technologies_string' => $this->technologies_string,
            'link' => $this->link,
            'github' => $this->github,
            'status' => $this->status,
            'status_class' => $this->status_class,
            'duration' => $this->duration,
            'team_size' => $this->team_size,
            'features' => $this->features,
            'challenges' => $this->challenges,
            'solutions' => $this->solutions,
            'results' => $this->results,
            'gallery' => $this->gallery,
            'gallery_urls' => $this->gallery_urls,
            'main_image' => $this->main_image,
            'video' => $this->video,
            'code_examples' => $this->code_examples,
            'is_featured' => $this->is_featured,
            'sort_order' => $this->sort_order,
            'published_at' => $this->published_at?->format('Y-m-d H:i:s'),
            'created_at' => $this->created_at?->format('Y-m-d H:i:s'),
            'updated_at' => $this->updated_at?->format('Y-m-d H:i:s'),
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