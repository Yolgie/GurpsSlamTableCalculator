<template>
  <div class="app-layout">
    <main class="content">
      <h1 class="text--center">
        GURPS Slam Table Calculator
      </h1>
      <SlamTableCalculator/>
      <SlamRulesGuide/>
    </main>

    <footer class="disclaimer">
      <h4>Disclaimer</h4>
      GURPS is a trademark of Steve Jackson Games, and its rules and art are copyrighted by Steve Jackson Games. All
      rights are reserved by Steve Jackson Games. This game aid is the original creation of Matthias 'Yolgie' Holzinger
      and is released for free distribution, and not for resale, under the permissions granted in the
      <a href="http://www.sjgames.com/general/online_policy.html">Steve Jackson Games Online Policy</a>.
    </footer>
  </div>
</template>

<script setup lang="ts">
import SlamTableCalculator from '@/components/SlamTableCalculator.vue'
import SlamRulesGuide from '@/components/SlamRulesGuide.vue'
</script>

<style>
html, body {
  margin: 0;
}

.app-layout {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  text-align: center;
  color: #2c3e50;
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.content {
  flex: 1;
  margin: clamp(1.25rem, 5vw, 2.5rem) clamp(1rem, 5vw, 3.75rem) 0;
}

footer {
  text-align: left;
  padding: 0 8px 5px 8px;
}
</style>
