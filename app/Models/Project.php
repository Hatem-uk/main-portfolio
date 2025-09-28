<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Project extends Model
{
    use HasFactory;

    protected $fillable = [
        'title',
        'slug',
        'description',
        'short_description',
        'additional_details',
        'technologies',
        'link',
        'github',
        'status',
        'duration',
        'team_size',
        'features',
        'challenges',
        'solutions',
        'results',
        'gallery',
        'video',
        'code_examples',
        'is_featured',
        'sort_order',
        'published_at'
    ];

    protected $casts = [
        'technologies' => 'array',
        'features' => 'array',
        'challenges' => 'array',
        'solutions' => 'array',
        'results' => 'array',
        'gallery' => 'array',
        'code_examples' => 'array',
        'is_featured' => 'boolean',
        'sort_order' => 'integer',
        'published_at' => 'datetime'
    ];

    // Get main image from gallery (first image)
    public function getMainImageAttribute()
    {
        if ($this->gallery && count($this->gallery) > 0) {
            return asset('storage/' . $this->gallery[0]);
        }
        
        return asset('portfolio.png'); // Default portfolio image
    }

    // Get gallery URLs
    public function getGalleryUrlsAttribute()
    {
        if (!$this->gallery) {
            return [];
        }

        return collect($this->gallery)->map(function ($image) {
            return asset('storage/' . $image);
        })->toArray();
    }

    // Scope for published projects
    public function scopePublished($query)
    {
        return $query->whereNotNull('published_at');
    }

    // Scope for featured projects
    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    // Scope for ordering
    public function scopeOrdered($query)
    {
        return $query->orderBy('sort_order')->orderBy('created_at', 'desc');
    }

    // Get formatted technologies as string
    public function getTechnologiesStringAttribute()
    {
        return implode(', ', $this->technologies ?? []);
    }

    // Get project status badge class
    public function getStatusClassAttribute()
    {
        return match($this->status) {
            'completed' => 'bg-green-100 text-green-800',
            'in-progress' => 'bg-yellow-100 text-yellow-800',
            'paused' => 'bg-gray-100 text-gray-800',
            default => 'bg-gray-100 text-gray-800'
        };
    }
}
