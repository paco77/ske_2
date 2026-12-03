<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactInfo extends Model
{
    protected $table = 'contact_info';

    protected $fillable = ['whatsapp', 'whatsapp_2', 'email', 'phone', 'phone_2', 'address'];
}
