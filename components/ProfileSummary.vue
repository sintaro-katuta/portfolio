<script setup lang="ts">
defineProps<{ page?: boolean }>();
</script>

<template>
  <div class="profile-summary">
    <ProfileAvatar :size="140" alt="勝田紳太郎のプロフィールアイコン" />
    <div>
      <component :is="page ? 'h2' : 'h3'" class="profile-name">勝田 紳太郎 <span lang="en">Sintaro Katuta</span></component>
      <p>大阪でWeb開発をしています。作業中に思いついたことを残すアプリや、散歩しながら聴けるラジオなど、自分の暮らしの中で欲しくなったものをつくっています。</p>
      <SocialLinks />
    </div>
  </div>
</template>
