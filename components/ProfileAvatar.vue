<script setup lang="ts">
defineProps<{ size: number; alt?: string }>();
</script>

<template>
  <img
    class="profile-avatar"
    src="~/assets/images/avatar.jpg"
    :width="size"
    :height="size"
    :alt="alt ?? ''"
  />
</template>
