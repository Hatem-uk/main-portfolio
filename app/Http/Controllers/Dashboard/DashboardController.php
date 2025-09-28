<?php

namespace App\Http\Controllers\Dashboard;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Models\Testimonial;

class DashboardController extends Controller
{
    public function index()
    {
        $projects = Project::published()
            ->ordered()
            ->get();

        $testimonials = Testimonial::orderBy('created_at', 'desc')
            ->get();

        return view('dashboard.index', [
            'projects' => $projects,
            'testimonials' => $testimonials,
        ]);
    }

    public function projects()
    {
        $projects = Project::orderBy('created_at', 'desc')
            ->get();

        return view('dashboard.projects.index', [
            'projects' => $projects,
        ]);
    }

    public function showProject(Project $project)
    {
        return view('dashboard.projects.show', [
            'project' => $project,
        ]);
    }

    public function createProject()
    {
        return view('dashboard.projects.create');
    }

    public function editProject(Project $project)
    {
        return view('dashboard.projects.edit', [
            'project' => $project,
        ]);
    }

    public function testimonials()
    {
        $testimonials = Testimonial::orderBy('created_at', 'desc')
            ->get();

        return view('dashboard.testimonials.index', [
            'testimonials' => $testimonials,
        ]);
    }

    public function showTestimonial(Testimonial $testimonial)
    {
        return view('dashboard.testimonials.show', [
            'testimonial' => $testimonial,
        ]);
    }

    public function createTestimonial()
    {
        return view('dashboard.testimonials.create');
    }


    public function editTestimonial(Testimonial $testimonial)
    {
        return view('dashboard.testimonials.edit', [
            'testimonial' => $testimonial,
        ]);
    }





}
