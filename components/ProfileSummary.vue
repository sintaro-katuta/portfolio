<script setup lang="ts">
defineProps<{ page?: boolean }>();
</script>

<template>
  <div class="profile-summary">
    <ProfileAvatar :size="140" alt="勝田紳太郎のプロフィールアイコン" />
    <div>
      <component :is="page ? 'h2' : 'h3'" class="profile-name">勝田 紳太郎 <span lang="en">Sintaro Katuta</span></component>
      <p>作業中のひらめきを書き留めるアプリや、散歩しながら聴けるラジオなど、日々の暮らしの中で自分が使いたいものをつくっています。</p>
      <SocialLinks />
    </div>
  </div>
</template>
