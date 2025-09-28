<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Testimonial extends Model
{
    use HasFactory;

    protected $fillable = [
        'client_name',
        'client_logo',
        'content',
        'rating'
    ];

    protected $casts = [
        'rating' => 'integer'
    ];

    // Get logo URL or default
    public function getLogoUrlAttribute()
    {
        if ($this->client_logo) {
            return asset('storage/' . $this->client_logo);
        }
        
        // Generate default logo based on name
        $initials = strtoupper(substr($this->client_name, 0, 2));
        return "https://ui-avatars.com/api/?name={$initials}&background=random&color=fff&size=100";
    }

    // Get formatted rating stars
    public function getRatingStarsAttribute()
    {
        return str_repeat('★', $this->rating) . str_repeat('☆', 5 - $this->rating);
    }
}