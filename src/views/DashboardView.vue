<script setup>
import axios from 'axios';
import { useRouter } from 'vue-router';

const router = useRouter()
async function handleLogout() {
    try {
        const response = await axios.post('http://localhost:3000/api/auth/logout', {}, {
            withCredentials: true
        })
        localStorage.removeItem("token")
        console.log(response)
        router.push('/')
    } catch (err) {
        console.log(err)
    }
}
</script>

<template>
    <div class="min-h-screen bg-gray-950 flex">

        <!-- Sidebar -->
        <aside class="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-gray-900 border-r border-white/10">
            <!-- Logo -->
            <div class="flex h-16 items-center gap-3 px-6 border-b border-white/10 shrink-0">
                <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
                    <svg class="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke-width="2"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                    </svg>
                </div>
                <span class="text-white font-semibold text-sm">MyApp</span>
            </div>

            <!-- Nav -->
            <nav class="flex-1 overflow-y-auto px-4 py-6 space-y-1">
                <a href="#"
                    class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-white bg-white/10">
                    <svg class="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.8"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                    </svg>
                    Dashboard
                </a>

                <a href="#"
                    class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition">
                    <svg class="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.8"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                    </svg>
                    Users
                </a>

                <a href="#"
                    class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition">
                    <svg class="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.8"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5m.75-9 3-3 2.148 2.148A12.061 12.061 0 0 1 16.5 7.605" />
                    </svg>
                    Analytics
                </a>

                <a href="#"
                    class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition">
                    <svg class="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.8"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
                    </svg>
                    Billing
                </a>

                <a href="#"
                    class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-gray-400 hover:text-white hover:bg-white/5 transition">
                    <svg class="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke-width="1.8"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round"
                            d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z" />
                        <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    </svg>
                    Settings
                </a>
            </nav>

            <!-- User + Logout -->
            <div class="shrink-0 px-4 py-4 border-t border-white/10">
                <div class="flex items-center gap-3">
                    <div
                        class="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold text-white shrink-0">
                        JD
                    </div>
                    <div class="flex-1 min-w-0">
                        <p class="text-sm font-medium text-white truncate">John Doe</p>
                        <p class="text-xs text-gray-400 truncate">john@example.com</p>
                    </div>
                    <button type="button" class="text-gray-400 hover:text-white transition" title="Sign out"
                        @click="handleLogout">
                        <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9" />
                        </svg>
                    </button>
                </div>
            </div>
        </aside>

        <!-- Main content -->
        <div class="flex-1 lg:pl-64">

            <!-- Top bar (mobile + page title) -->
            <header
                class="sticky top-0 z-10 flex h-16 items-center gap-4 border-b border-white/10 bg-gray-950/80 backdrop-blur px-6">
                <h1 class="text-white font-semibold text-lg">Dashboard</h1>
                <div class="ml-auto flex items-center gap-3">
                    <!-- Notification bell -->
                    <button type="button" class="relative text-gray-400 hover:text-white transition">
                        <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round"
                                d="M14.857 17.082a23.848 23.848 0 0 0 5.454-1.31A8.967 8.967 0 0 1 18 9.75V9A6 6 0 0 0 6 9v.75a8.967 8.967 0 0 1-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 0 1-5.714 0m5.714 0a3 3 0 1 1-5.714 0" />
                        </svg>
                        <!-- Badge -->
                        <span
                            class="absolute -top-0.5 -right-0.5 h-2 w-2 rounded-full bg-indigo-500 ring-2 ring-gray-950"></span>
                    </button>
                    <!-- Avatar (mobile) -->
                    <div
                        class="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold text-white lg:hidden">
                        JD
                    </div>
                </div>
            </header>

            <main class="px-6 py-8 space-y-8">

                <!-- Stat Cards -->
                <section>
                    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                        <!-- Card 1 -->
                        <div class="rounded-xl bg-gray-900 ring-1 ring-white/10 p-5">
                            <div class="flex items-center justify-between">
                                <p class="text-sm text-gray-400">Total Users</p>
                                <div
                                    class="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600/20 text-indigo-400">
                                    <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="1.8"
                                        stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                                    </svg>
                                </div>
                            </div>
                            <p class="mt-3 text-2xl font-bold text-white">—</p>
                            <p class="mt-1 text-xs text-gray-500">No data available</p>
                        </div>

                        <!-- Card 2 -->
                        <div class="rounded-xl bg-gray-900 ring-1 ring-white/10 p-5">
                            <div class="flex items-center justify-between">
                                <p class="text-sm text-gray-400">Revenue</p>
                                <div
                                    class="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600/20 text-emerald-400">
                                    <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="1.8"
                                        stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                                    </svg>
                                </div>
                            </div>
                            <p class="mt-3 text-2xl font-bold text-white">—</p>
                            <p class="mt-1 text-xs text-gray-500">No data available</p>
                        </div>

                        <!-- Card 3 -->
                        <div class="rounded-xl bg-gray-900 ring-1 ring-white/10 p-5">
                            <div class="flex items-center justify-between">
                                <p class="text-sm text-gray-400">Active Sessions</p>
                                <div
                                    class="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600/20 text-sky-400">
                                    <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="1.8"
                                        stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
                                    </svg>
                                </div>
                            </div>
                            <p class="mt-3 text-2xl font-bold text-white">—</p>
                            <p class="mt-1 text-xs text-gray-500">No data available</p>
                        </div>

                        <!-- Card 4 -->
                        <div class="rounded-xl bg-gray-900 ring-1 ring-white/10 p-5">
                            <div class="flex items-center justify-between">
                                <p class="text-sm text-gray-400">Conversion Rate</p>
                                <div
                                    class="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-600/20 text-amber-400">
                                    <svg class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke-width="1.8"
                                        stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round"
                                            d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
                                    </svg>
                                </div>
                            </div>
                            <p class="mt-3 text-2xl font-bold text-white">—</p>
                            <p class="mt-1 text-xs text-gray-500">No data available</p>
                        </div>
                    </div>
                </section>

                <!-- Chart + Recent Activity -->
                <section class="grid grid-cols-1 gap-6 lg:grid-cols-3">

                    <!-- Chart placeholder -->
                    <div class="lg:col-span-2 rounded-xl bg-gray-900 ring-1 ring-white/10 p-6">
                        <div class="flex items-center justify-between mb-6">
                            <h2 class="text-sm font-semibold text-white">Overview</h2>
                            <div class="flex gap-2">
                                <button
                                    class="rounded-md bg-white/10 px-3 py-1 text-xs text-gray-300 hover:bg-white/20 transition">7d</button>
                                <button class="rounded-md bg-indigo-600 px-3 py-1 text-xs text-white">30d</button>
                                <button
                                    class="rounded-md bg-white/10 px-3 py-1 text-xs text-gray-300 hover:bg-white/20 transition">90d</button>
                            </div>
                        </div>
                        <!-- Empty chart area -->
                        <div
                            class="flex h-52 items-center justify-center rounded-lg border border-dashed border-white/10">
                            <div class="text-center">
                                <svg class="mx-auto h-8 w-8 text-gray-600" fill="none" viewBox="0 0 24 24"
                                    stroke-width="1.5" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round"
                                        d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
                                </svg>
                                <p class="mt-2 text-sm text-gray-500">No chart data</p>
                            </div>
                        </div>
                    </div>

                    <!-- Recent Activity -->
                    <div class="rounded-xl bg-gray-900 ring-1 ring-white/10 p-6">
                        <h2 class="text-sm font-semibold text-white mb-6">Recent Activity</h2>
                        <div
                            class="flex flex-col items-center justify-center h-52 rounded-lg border border-dashed border-white/10">
                            <svg class="h-8 w-8 text-gray-600" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                                stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round"
                                    d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                            </svg>
                            <p class="mt-2 text-sm text-gray-500">No recent activity</p>
                        </div>
                    </div>
                </section>

                <!-- Recent Users Table -->
                <section class="rounded-xl bg-gray-900 ring-1 ring-white/10 overflow-hidden">
                    <div class="flex items-center justify-between px-6 py-4 border-b border-white/10">
                        <h2 class="text-sm font-semibold text-white">Recent Users</h2>
                        <button class="text-xs font-medium text-indigo-400 hover:text-indigo-300 transition">View
                            all</button>
                    </div>
                    <div class="overflow-x-auto">
                        <table class="w-full text-sm">
                            <thead>
                                <tr class="border-b border-white/10 text-xs text-gray-400 uppercase tracking-wide">
                                    <th class="px-6 py-3 text-left font-medium">Name</th>
                                    <th class="px-6 py-3 text-left font-medium">Email</th>
                                    <th class="px-6 py-3 text-left font-medium">Role</th>
                                    <th class="px-6 py-3 text-left font-medium">Status</th>
                                    <th class="px-6 py-3 text-left font-medium">Joined</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td colspan="5" class="px-6 py-16 text-center">
                                        <svg class="mx-auto h-8 w-8 text-gray-600" fill="none" viewBox="0 0 24 24"
                                            stroke-width="1.5" stroke="currentColor">
                                            <path stroke-linecap="round" stroke-linejoin="round"
                                                d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                                        </svg>
                                        <p class="mt-2 text-sm text-gray-500">No users yet</p>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

            </main>
        </div>
    </div>
</template>
