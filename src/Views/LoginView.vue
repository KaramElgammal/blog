<script setup>
import { auth } from '@/firebase/config';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();

const email = ref(null);
const password = ref(null);
const errMessage = ref(null);

const login = async() => {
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

    await signInWithEmailAndPassword(auth,email.value,password.value)
    router.push('/home');
}
</script>

<template>
    <main class="flex items-center justify-center w-full px-4">
    <form @submit.prevent="login" class="flex w-full flex-col max-w-96"><br><br><br>
        <h2 class="text-4xl font-medium text-gray-900">Login</h2>

        <p class="mt-4 text-base text-gray-500/90">
            Please enter email and password to access.
        </p>

        <div class="mt-10">
            <label class="font-medium">Email</label>
            <input
                placeholder="Please enter your email"
                class="mt-2 rounded-md ring ring-gray-200 focus:ring-2 focus:ring-indigo-600 outline-none px-3 py-3 w-full"
                required
                type="email"
                name="email"
                v-model="email"
            />
        </div>

        <div class="mt-6">
            <label class="font-medium">Password</label>
            <input
                placeholder="Please enter your password"
                class="mt-2 rounded-md ring ring-gray-200 focus:ring-2 focus:ring-indigo-600 outline-none px-3 py-3 w-full"
                required
                type="password"
                name="password"
                v-model="password"
            />
        </div>
        <div class="text-red-500">
            {{ errMessage }}
        </div>
        <button
            type="submit"
            class="mt-8 py-3 w-full cursor-pointer rounded-md bg-indigo-600 text-white transition hover:bg-indigo-700"

        >
            Login
        </button>
        <p class='text-center py-8'>
            Don't have an account? <a href="/signup" class="text-indigo-600 hover:underline">Sign up</a>
        </p>
    </form>
</main>
</template>

<style scoped>

</style>