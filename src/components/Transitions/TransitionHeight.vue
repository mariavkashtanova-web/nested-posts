<script setup lang="ts"></script>

<template>
  <Transition
    enter-from-class="h-0! opacity-0"
    enter-active-class="transition-[height,opacity] duration-300 ease-linear [interpolate-size:allow-keywords] overflow-hidden"
    leave-active-class="transition-[height,opacity] duration-300 ease-linear [interpolate-size:allow-keywords] overflow-hidden"
    leave-to-class="h-0! opacity-0"
  >
    <slot></slot>
  </Transition>
</template>

<style lang="scss"></style>
