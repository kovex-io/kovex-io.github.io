<script setup lang="ts">
const replies = [
  { request: 'GET /users/42', status: 200, body: '{"id":42}' },
  {
    request: 'GET /users/abc',
    status: 422,
    body: '{"code":"VALIDATION_FAILED","details":[{"in":"params","path":"/id","message":"must be integer"}]}'
  },
  {
    request: 'GET /users/0',
    status: 422,
    body: '{"code":"VALIDATION_FAILED","details":[{"in":"params","path":"/id","message":"must be >= 1"}]}'
  }
]
</script>

<template>
  <figure class="replies" aria-label="Replies from the app">
    <div v-for="reply in replies" :key="reply.request" class="reply">
      <span class="request">{{ reply.request }}</span>
      <span class="status" :class="reply.status < 400 ? 'ok' : 'refused'">{{ reply.status }}</span>
      <code class="body">{{ reply.body }}</code>
    </div>
  </figure>
</template>
