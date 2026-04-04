<script setup>
import { ref, onMounted, watch } from 'vue'
import axios from 'axios';
import { useRouter, useRoute } from 'vue-router';
import api from '@/ultis/api';
const email = ref('')
const password = ref('')
const token = ref(localStorage.getItem("token") || null)
const router = useRouter()
const API_URL = import.meta.env.VITE_BACKEND_URL
// const route = useRoute()

// watch(() => route.query, async (token) => {
//   console.log(route.query.token)
//   try {
//     const { data } = await axios.get('http://localhost:3000/api/auth/me', {
//       headers: {
//         Authorization: `Bearer ${token}`
//       }
//     })
//     localStorage.setItem('user', data)
//     window.history.replaceState(
//       {},
//       document.title,
//       window.location.pathname
//     )
//     router.push('/dashboard')
//   } catch (err) {
//     console.log(err)
//   }
// })



async function handleEmailLogin() {
  try {
    // const { data } = await axios.post(`${API_URL}/auth/login`, {
    //   email: email.value,
    //   password: password.value
    // }, {
    //   withCredentials: true
    // })
    const { data } = await api.post('/auth/login', {
      email: email.value,
      password: password.value
    }, {
      withCredentials: true
    })
    if (data.token) {
      token.value = data.token
      localStorage.setItem("token", data.token)
      router.push('/dashboard')
    }

  } catch (err) {
    console.log(err)
  }
}

function handleForgotPassword() {
  // TODO: implement forgot password flow
}

function handleGoogleLogin() {
  // TODO: implement Google OAuth login
}

function handleGitHubLogin() {
  // TODO: implement GitHub OAuth login
}

function handleSignUp() {
  // TODO: implement sign-up navigation
}
</script>

<template>
  <div class="min-h-screen bg-gray-950 flex flex-col justify-center px-6 py-12 lg:px-8">
    <!-- Logo + Heading -->
    <div class="sm:mx-auto sm:w-full sm:max-w-sm">
      <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-600 shadow-lg">
        <svg class="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round"
            d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
        </svg>
      </div>
      <h2 class="mt-6 text-center text-2xl font-bold tracking-tight text-white">
        Sign in to your account
      </h2>
      <p class="mt-2 text-center text-sm text-gray-400">
        Welcome back! Please enter your details.
      </p>
    </div>

    <!-- Card -->
    <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-sm">
      <div class="bg-gray-900 px-6 py-8 rounded-2xl shadow-xl ring-1 ring-white/10">

        <!-- Email / Password Form -->
        <form class="space-y-5" @submit.prevent="handleEmailLogin">
          <div>
            <label for="email" class="block text-sm font-medium text-gray-300">Email address</label>
            <div class="mt-1.5">
              <input id="email" v-model="email" type="email" name="email" required autocomplete="email"
                placeholder="you@example.com"
                class="block w-full rounded-lg bg-gray-800 px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 outline-none transition" />
            </div>
          </div>

          <div>
            <div class="flex items-center justify-between">
              <label for="password" class="block text-sm font-medium text-gray-300">Password</label>
              <button type="button" class="text-sm font-medium text-indigo-400 hover:text-indigo-300 transition"
                @click="handleForgotPassword">
                Forgot password?
              </button>
            </div>
            <div class="mt-1.5">
              <input id="password" v-model="password" type="password" name="password" required
                autocomplete="current-password" placeholder="••••••••"
                class="block w-full rounded-lg bg-gray-800 px-3.5 py-2.5 text-sm text-white placeholder:text-gray-500 ring-1 ring-inset ring-white/10 focus:ring-2 focus:ring-inset focus:ring-indigo-500 outline-none transition" />
            </div>
          </div>

          <button type="submit"
            class="mt-1 flex w-full justify-center rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 active:bg-indigo-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 transition">
            Sign in
          </button>
        </form>

        <!-- Divider -->
        <div class="relative mt-6">
          <div class="absolute inset-0 flex items-center" aria-hidden="true">
            <div class="w-full border-t border-white/10"></div>
          </div>
          <div class="relative flex justify-center text-sm">
            <span class="bg-gray-900 px-3 text-gray-400">Or continue with</span>
          </div>
        </div>

        <!-- OAuth Buttons -->
        <div class="mt-5 grid grid-cols-2 gap-3">
          <!-- Google -->
          <a :href="`${API_URL}/auth/google`"
            class="flex w-full items-center justify-center gap-2.5 rounded-lg bg-gray-800 px-4 py-2.5 text-sm font-medium text-gray-200 ring-1 ring-inset ring-white/10 hover:bg-gray-700 active:bg-gray-600 transition">
            <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4" />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853" />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"
                fill="#FBBC05" />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335" />
            </svg>
            Google
          </a>

          <!-- GitHub -->
          <button type="button"
            class="flex w-full items-center justify-center gap-2.5 rounded-lg bg-gray-800 px-4 py-2.5 text-sm font-medium text-gray-200 ring-1 ring-inset ring-white/10 hover:bg-gray-700 active:bg-gray-600 transition"
            @click="handleGitHubLogin">
            <svg class="h-4 w-4 shrink-0 fill-white" viewBox="0 0 24 24" aria-hidden="true">
              <path fill-rule="evenodd" clip-rule="evenodd"
                d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
            </svg>
            GitHub
          </button>
        </div>

        <!-- Sign up link -->
        <p class="mt-6 text-center text-sm text-gray-400">
          Don't have an account?
          <button type="button" class="font-semibold text-indigo-400 hover:text-indigo-300 transition"
            @click="handleSignUp">
            Sign up
          </button>
        </p>

      </div>
    </div>
  </div>
</template>
