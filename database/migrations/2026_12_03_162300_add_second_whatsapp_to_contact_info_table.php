<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('contact_info', function (Blueprint $table) {
            $table->string('whatsapp_2')->nullable()->after('whatsapp');
            $table->string('phone_2')->nullable()->after('phone');
        });

        $contact = DB::table('contact_info')->first();

        if ($contact) {
            DB::table('contact_info')
                ->where('id', $contact->id)
                ->update([
                    'whatsapp' => '524443222167',
                    'phone' => '+524443222167',
                    'whatsapp_2' => '524443751823',
                    'phone_2' => '+524443751823',
                    'updated_at' => now(),
                ]);
        } else {
            DB::table('contact_info')->insert([
                'whatsapp' => '524443222167',
                'whatsapp_2' => '524443751823',
                'phone' => '+524443222167',
                'phone_2' => '+524443751823',
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }

    public function down(): void
    {
        Schema::table('contact_info', function (Blueprint $table) {
            $table->dropColumn(['whatsapp_2', 'phone_2']);
        });
    }
};
