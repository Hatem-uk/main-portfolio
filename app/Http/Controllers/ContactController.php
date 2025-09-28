<?php

namespace App\Http\Controllers;

use App\Models\Contact;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Inertia\Inertia;

class ContactController extends Controller
{
    public function store(Request $request)
    {
        // Validate the request
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'nullable|string|max:20',
            'subject' => 'required|string|max:255',
            'message' => 'required|string|max:1000',
        ]);

        if ($validator->fails()) {
            return back()->withErrors($validator)->withInput();
        }

        try {
            // Create the contact record
            Contact::create([
                'name' => $request->name,
                'email' => $request->email,
                'phone' => $request->phone,
                'subject' => $request->subject,
                'message' => $request->message,
                'status' => 'new',
            ]);

            return back()->with('success', 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.');

        } catch (\Exception $e) {
            return back()->with('error', 'حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.');
        }
    }

    // Admin method to view all contacts
    public function index()
    {
        $contacts = Contact::orderBy('created_at', 'desc')->paginate(10);
        
        return view('dashboard.contacts.index', compact('contacts'));
    }

    // Admin method to view a specific contact
    public function show(Contact $contact)
    {
        // Mark as read if it's new
        if ($contact->status === 'new') {
            $contact->markAsRead();
        }

        return view('dashboard.contacts.show', compact('contact'));
    }

    // Admin method to mark as replied
    public function markAsReplied(Contact $contact)
    {
        $contact->markAsReplied();
        
        return back()->with('success', 'تم تمييز الرسالة كتم الرد عليها.');
    }

    // Admin method to delete contact
    public function destroy(Contact $contact)
    {
        $contact->delete();
        
        return back()->with('success', 'تم حذف الرسالة بنجاح.');
    }
}
