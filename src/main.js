import Vue from "vue";
import App from "./App.vue";
import router from "./router";
import store from "./store";

Vue.config.productionTip = false;

// Create Vue instance
new Vue({
  router,
  store,
  render: h => h(App)
}).$mount("#app");

// Hide loading screen
const loadingElement = document.getElementById('page-loading');
if (loadingElement) {
  loadingElement.remove();
}
