<template>
  <div id="app">
    <header class="app-header">
      <h1>Five Bites 🍔</h1>
      <!-- Temporary logout for testing -->
      <button v-if="isLoggedIn" @click="logout" style="margin-left: auto;">
        Logout (temp)
      </button>
    </header>

    <main class="app-main">
      <LoginButton />

      <div v-if="isLoggedIn" class="user-info">
        <img
          v-if="currentUser?.photoURL"
          :src="currentUser.photoURL"
          :alt="`${currentUser.displayName}'s avatar`"
          class="user-avatar"
        />
        <p class="user-greeting">Welcome, {{ currentUser?.displayName || 'Guest' }}</p>
      </div>

      <router-view />
    </main>
  </div>
</template>

<script setup lang="ts">
import './App.css';
import LoginButton from './components/LoginButton/LoginButton.vue';
import useAuth from "./composables/useAuth";


const { isLoggedIn, currentUser, logout } = useAuth();
</script>