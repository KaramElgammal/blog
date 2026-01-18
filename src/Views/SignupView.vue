<script setup>
    import { createUserWithEmailAndPassword } from 'firebase/auth';
    import {auth} from '@/firebase/config.js';
    import { ref } from 'vue';
    import { useRouter } from 'vue-router';

    const router = useRouter();

    const email = ref(null);
    const password = ref(null);
    const confirm_password = ref(null);
    const errMessage = ref(null);

    const sign_up = async() => {
        if(email.value == null){
            errMessage.value = "Invalid E-Mail Please Try Again !";
            return;
        }
        else if(password.value == null){
            errMessage.value = "Invalid Password Please Try Again !";
            return;
        }
        else if(password.value.length <= 6){
            errMessage.value = "Password Is At Least 6 Character !";
            return;
        }
        else if(password.value != confirm_password.value){
            errMessage.value = "Password Must Be Confirm Password !";
            return;
        }

        await createUserWithEmailAndPassword(auth,email.value,password.value);
        
        router.push({name:'home'})
    }

</script>

<template>
<br><br>    
<main class="flex justify-center">
    <div class="w-full max-w-sm rounded-lg bg-gray-70 border border-gray-200 p-4 mx-2">
        <div class="py-4 flex justify-center">
            <a href="/">
                <img src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/dummyLogo/dummyFavicon.svg"
                    alt="icon" width="45" height="45" loading="lazy" />
            </a>
        </div>
        <h1 class="mb-4 text-center text-2xl font-semibold">Create new account</h1>
        <form @submit.prevent="sign_up">
            <div class="mb-4">
                <label for="email" class="mb-1 block text-sm text-gray-400">Email</label>
                <input v-model="email" type="email" id="email" placeholder="name@example.com" autocomplete="email"
                 class="py-2 w-full rounded border border-gray-300 bg-slate-100 px-2 text-center text-gray-400 placeholder-[#7f8c8d] focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
            </div>
            <div class="mb-4">
                <label for="password" class="mb-1 block text-sm text-gray-400">Password</label>
                <input v-model="password" type="password" id="password" placeholder="Password" autocomplete="new-password" 
                    class="py-2 w-full rounded border border-gray-300 bg-slate-100 px-2 text-center text-gray-400 focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
            </div>
            <div class="mb-4">
                <label for="password" class="mb-1 block text-sm text-gray-400">Confirm Password</label>
                <input v-model="confirm_password" type="password" id="password" placeholder="Confirm Password" autocomplete="confirm_passwordd"                     class="py-2 w-full rounded border border-gray-300 bg-slate-100 px-2 text-center text-gray-400 focus:ring-2 focus:ring-indigo-500 focus:outline-none" />
            </div>

            <div class="text-red-500">
                {{ errMessage }}
            </div>

            <div class="mb-2 text-right">
                <a href="#" class="text-sm text-gray-400 hover:text-indigo-500">Forgot Password?</a>
            </div>
            <button
                class="py-2.5 font-medium w-full rounded bg-indigo-500 text-white transition-colors duration-300 hover:bg-indigo-600">Create
                account</button>

            <div class="mt-4 text-center">
                <p class="text-sm text-gray-400">Already have an account? <a href="/login" class="text-indigo-500 hover:text-indigo-600">Login</a></p>
            </div>
        </form>


    </div>
</main>
</template>

<style scoped>
    
</style>