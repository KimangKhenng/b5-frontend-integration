<template>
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
                        <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-600/20 text-sky-400">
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
                        <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-600/20 text-amber-400">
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
                <div class="flex h-52 items-center justify-center rounded-lg border border-dashed border-white/10">
                    <div class="text-center">
                        <svg class="mx-auto h-8 w-8 text-gray-600" fill="none" viewBox="0 0 24 24" stroke-width="1.5"
                            stroke="currentColor">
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
</template>