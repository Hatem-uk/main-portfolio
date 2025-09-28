<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class DashboardTestimonialStoreRequest extends FormRequest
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
        return [
            'client_name' => 'required|string|max:255',
            'content' => 'required|string|min:20|max:500',
            'rating' => 'required|integer|min:1|max:5',
            'client_logo' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048'
        ];
    }

    /**
     * Get custom messages for validator errors.
     */
    public function messages(): array
    {
        return [
            'client_name.required' => 'The client name is required.',
            'client_name.max' => 'The client name may not be greater than 255 characters.',
            'content.required' => 'The testimonial content is required.',
            'content.min' => 'The testimonial content must be at least 20 characters.',
            'content.max' => 'The testimonial content may not be greater than 500 characters.',
            'rating.required' => 'The rating is required.',
            'rating.integer' => 'The rating must be an integer.',
            'rating.min' => 'The rating must be at least 1.',
            'rating.max' => 'The rating may not be greater than 5.',
            'client_logo.image' => 'The client logo must be an image.',
            'client_logo.mimes' => 'The client logo must be a file of type: jpeg, png, jpg, gif.',
            'client_logo.max' => 'The client logo may not be greater than 2048 kilobytes.'
        ];
    }

    /**
     * Get custom attributes for validator errors.
     */
    public function attributes(): array
    {
        return [
            'client_name' => 'client name',
            'content' => 'testimonial content',
            'rating' => 'rating',
            'client_logo' => 'client logo'
        ];
    }
}