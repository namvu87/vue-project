<template>
  <div class="home">
    <div class="container">
      <h1 class="title">{{ title }}</h1>
      <p class="subtitle">Chào mừng đến với dự án mới</p>
      <p class="description">
        Đây là một dự án Vue.js với Vite làm build tool.
      </p>
      <button @click="incrementCounter" class="btn">
        Click me: {{ counter }}
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Home',
  data() {
    return {
      counter: 0
    }
  },
  computed: {
    title() {
      return this.$store.getters['app/getTitle']
    }
  },
  methods: {
    incrementCounter() {
      this.counter++
    }
  }
}
</script>

<style scoped>
.home {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.container {
  text-align: center;
  background: white;
  padding: 3rem 4rem;
  border-radius: 10px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
}

.title {
  font-size: 2.5rem;
  font-weight: 700;
  color: #333;
  margin-bottom: 0.5rem;
}

.subtitle {
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 1rem;
}

.description {
  font-size: 1rem;
  color: #888;
  margin-bottom: 2rem;
}

.btn {
  background: #667eea;
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  font-size: 1rem;
  border-radius: 5px;
  cursor: pointer;
  transition: background 0.3s;
}

.btn:hover {
  background: #5568d3;
}
</style>

