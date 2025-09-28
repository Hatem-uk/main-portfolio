<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Support\Str;

class ProjectUpdateRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        $projectId = $this->route('project') ? $this->route('project')->id : null;
        
        return [
            'title' => 'sometimes|string|max:255',
            'slug' => 'sometimes|string|max:255|unique:projects,slug,' . $projectId,
            'description' => 'sometimes|string',
            'short_description' => 'nullable|string|max:500',
            'additional_details' => 'nullable|string',
            'technologies' => 'nullable',
            'link' => 'nullable|url',
            'github' => 'nullable|url',
            'status' => 'sometimes|in:completed,in-progress,paused',
            'duration' => 'nullable|string|max:100',
            'team_size' => 'nullable|string|max:100',
            'features' => 'nullable|string',
            'features.*' => 'string',
            'challenges' => 'nullable|string',
            'challenges.*' => 'string',
            'solutions' => 'nullable|string',
            'solutions.*' => 'string',
            'results' => 'nullable|string',
            'results.*' => 'string',
            'gallery' => 'nullable|array',
            'gallery.*' => 'image|mimes:jpeg,png,jpg,gif|max:2048',
            'video' => 'nullable|url',
            'code_examples' => 'nullable|string',
            'code_examples.*' => 'string',
            'is_featured' => 'boolean',
            'sort_order' => 'integer|min:0',
            'published_at' => 'nullable|date',
            'existing_gallery' => 'nullable|array',
            'removed_gallery' => 'nullable|array'
        ];
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'title.string' => 'The project title must be a string.',
            'title.max' => 'The project title may not be greater than 255 characters.',
            'slug.string' => 'The project slug must be a string.',
            'slug.unique' => 'The project slug must be unique.',
            'description.string' => 'The project description must be a string.',
            'short_description.max' => 'The short description may not be greater than 500 characters.',
            'link.url' => 'The project link must be a valid URL.',
            'github.url' => 'The GitHub link must be a valid URL.',
            'status.in' => 'The project status must be one of: completed, in-progress, paused.',
            'duration.max' => 'The duration may not be greater than 100 characters.',
            'team_size.max' => 'The team size may not be greater than 100 characters.',
            'gallery.*.image' => 'Each gallery item must be an image.',
            'gallery.*.mimes' => 'Each gallery item must be a file of type: jpeg, png, jpg, gif.',
            'gallery.*.max' => 'Each gallery item may not be greater than 2048 kilobytes.',
            'video.url' => 'The video link must be a valid URL.',
            'sort_order.integer' => 'The sort order must be an integer.',
            'sort_order.min' => 'The sort order must be at least 0.',
            'published_at.date' => 'The published date must be a valid date.'
        ];
    }

    /**
     * Get custom attributes for validator errors.
     */
    public function attributes(): array
    {
        return [
            'title' => 'project title',
            'slug' => 'project slug',
            'description' => 'project description',
            'short_description' => 'short description',
            'additional_details' => 'additional details',
            'technologies' => 'technologies',
            'link' => 'project link',
            'github' => 'GitHub link',
            'status' => 'project status',
            'duration' => 'duration',
            'team_size' => 'team size',
            'features' => 'features',
            'challenges' => 'challenges',
            'solutions' => 'solutions',
            'results' => 'results',
            'gallery' => 'gallery',
            'video' => 'video link',
            'code_examples' => 'code examples',
            'is_featured' => 'featured status',
            'sort_order' => 'sort order',
            'published_at' => 'published date',
            'existing_gallery' => 'existing gallery',
            'removed_gallery' => 'removed gallery'
        ];
    }

    /**
     * Prepare the data for validation.
     */
    protected function prepareForValidation(): void
    {
        // Generate slug from title if title changed
        if ($this->has('title') && $this->route('project')) {
            $project = $this->route('project');
            if ($this->title !== $project->title) {
                $this->merge([
                    'slug' => Str::slug($this->title)
                ]);
            }
        }
    }

    /**
     * Get the validated data with processed arrays.
     */
    public function validated($key = null, $default = null)
    {
        $validated = parent::validated($key, $default);
        
        // Process array fields
        $arrayFields = ['technologies', 'features', 'challenges', 'solutions', 'results', 'code_examples'];
        
        foreach ($arrayFields as $field) {
            if (isset($validated[$field])) {
                $validated[$field] = $this->processArrayField($validated[$field]);
            }
        }

        return $validated;
    }

    /**
     * Process array field from string to array
     */
    private function processArrayField($value)
    {
        if (is_string($value)) {
            try {
                // Try to parse as JSON first
                $decoded = json_decode($value, true);
                if (json_last_error() === JSON_ERROR_NONE) {
                    return array_filter($decoded, function($item) {
                        return !empty(trim($item));
                    });
                }
            } catch (\Exception $e) {
                // If not JSON, split by newline or comma
                $separator = strpos($value, "\n") !== false ? "\n" : ",";
                $items = array_map('trim', explode($separator, $value));
                return array_filter($items, function($item) {
                    return !empty(trim($item));
                });
            }
        }
        
        return $value;
    }
}