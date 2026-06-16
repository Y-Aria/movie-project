<template>
  <div>
    <p>给电影打分：</p>
    <el-rate v-model="score"></el-rate>
  </div>
</template>
<script setup>
import { ref } from "vue"
const score = ref(0)
</script>