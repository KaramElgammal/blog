<script setup>
import {auth} from '@/firebase/config.js';
</script>

<template>
    <nav class="bg-white shadow-sm sticky top-0 z-50">
        <div class="container mx-auto px-6 py-4 flex justify-between items-center">
            <p class="text-2xl font-bold text-indigo-600">Welcome {{ auth?.currentUser?.email }}</p>
            <div class="space-x-reverse space-x-6">
                <a href="/login" class="hover:text-indigo-600 transition">Loginout</a>
            </div>
        </div>
    </nav>

    <header class="bg-indigo-600 py-16">
        <div class="container mx-auto px-6 text-center">
            <h1 class="text-4xl md:text-5xl font-extrabold text-white mb-4">مرحباً بك في عالم التدوين</h1>
            <p class="text-indigo-100 text-lg">نشاركك أحدث الأفكار، النصائح، والقصص الملهمة.</p>
        </div>
    </header>

    <main class="container mx-auto px-6 py-12">
        <h2 class="text-3xl font-bold mb-8 text-right">آخر المقالات</h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            <article class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80" alt="صورة المقال" class="w-full h-48 object-cover">
                <div class="p-6">
                    <span class="text-indigo-600 text-sm font-semibold uppercase tracking-wide">برمجة</span>
                    <h3 class="mt-2 text-xl font-bold leading-tight">كيف تبدأ رحلتك في تعلم البرمجة من الصفر</h3>
                    <p class="mt-3 text-gray-600 text-sm">هذا النص هو مثال لنص يمكن أن يستبدل في نفس المساحة، لقد تم توليد هذا النص من مولد النص العربى...</p>
                    <div class="mt-6 flex items-center justify-between">
                        <span class="text-gray-500 text-xs">15 يناير 2026</span>
                        <a href="#" class="text-indigo-600 font-medium hover:underline">اقرأ المزيد ←</a>
                    </div>
                </div>
            </article>

            <article class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                <img src="https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=600&q=80" alt="صورة المقال" class="w-full h-48 object-cover">
                <div class="p-6">
                    <span class="text-green-600 text-sm font-semibold uppercase tracking-wide">تصميم</span>
                    <h3 class="mt-2 text-xl font-bold leading-tight">أساسيات تصميم واجهة المستخدم الناجحة</h3>
                    <p class="mt-3 text-gray-600 text-sm">التصميم ليس مجرد شكل، بل هو طريقة عمل الأشياء وتفاعلها مع المستخدم النهائي...</p>
                    <div class="mt-6 flex items-center justify-between">
                        <span class="text-gray-500 text-xs">10 يناير 2026</span>
                        <a href="#" class="text-indigo-600 font-medium hover:underline">اقرأ المزيد ←</a>
                    </div>
                </div>
            </article>

            <article class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition">
                <img src="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=600&q=80" alt="صورة المقال" class="w-full h-48 object-cover">
                <div class="p-6">
                    <span class="text-yellow-600 text-sm font-semibold uppercase tracking-wide">تكنولوجيا</span>
                    <h3 class="mt-2 text-xl font-bold leading-tight">مستقبل الذكاء الاصطناعي في عام 2026</h3>
                    <p class="mt-3 text-gray-600 text-sm">نظرة عميقة على التحولات التكنولوجية الكبرى التي نعيشها اليوم وتأثيرها على حياتنا...</p>
                    <div class="mt-6 flex items-center justify-between">
                        <span class="text-gray-500 text-xs">05 يناير 2026</span>
                        <a href="#" class="text-indigo-600 font-medium hover:underline">اقرأ المزيد ←</a>
                    </div>
                </div>
            </article>

        </div>
    </main>

    <footer class="bg-white border-t border-gray-200 py-8">
        <div class="container mx-auto px-6 text-center text-gray-600">
            <p>&copy; 2026 جميع الحقوق محفوظة لمدونتي.</p>
        </div>
    </footer>
</template>

<style scoped>

</style>