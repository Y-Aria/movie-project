<template>
  <div class="slot-wrap">
    <h3>{{ title }}</h3>
    <!-- 插槽：父页面可自定义填充内容 -->
    <slot></slot>
  </div>
</template>

<script setup>
defineProps(["title"])
</script>

<style scoped>
.slot-wrap {
  border: 2px solid #666;
  padding: 20px;
  margin: 20px 0;
}
</style>