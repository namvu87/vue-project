<template>
  <div class="app-layout">
    <!-- Sidebar -->
    <aside class="sidebar" :class="{ collapsed: sidebarCollapsed }">
      <div class="sidebar-header">
        <h3 v-if="!sidebarCollapsed">Palee</h3>
        <button class="toggle-btn" @click="toggleSidebar">
          {{ sidebarCollapsed ? '☰' : '✕' }}
        </button>
      </div>
      
      <nav class="sidebar-nav">
        <router-link to="/" class="nav-item" active-class="active">
          <span class="icon">🏠</span>
          <span v-if="!sidebarCollapsed">Dashboard</span>
        </router-link>
        
        <div class="nav-group">
          <div class="nav-group-title" v-if="!sidebarCollapsed">Order Management</div>
          <router-link to="/om/order" class="nav-item" active-class="active">
            <span class="icon">📦</span>
            <span v-if="!sidebarCollapsed">Orders</span>
          </router-link>
          <router-link to="/om/marketing/leads" class="nav-item" active-class="active">
            <span class="icon">📊</span>
            <span v-if="!sidebarCollapsed">Marketing Leads</span>
          </router-link>
        </div>
        
        <div class="nav-group">
          <div class="nav-group-title" v-if="!sidebarCollapsed">Inventory</div>
          <router-link to="/inventory/export" class="nav-item" active-class="active">
            <span class="icon">📤</span>
            <span v-if="!sidebarCollapsed">Export</span>
          </router-link>
          <router-link to="/inventory/import" class="nav-item" active-class="active">
            <span class="icon">📥</span>
            <span v-if="!sidebarCollapsed">Import</span>
          </router-link>
        </div>
        
        <div class="nav-group">
          <div class="nav-group-title" v-if="!sidebarCollapsed">Account</div>
          <router-link to="/account/users" class="nav-item" active-class="active">
            <span class="icon">👥</span>
            <span v-if="!sidebarCollapsed">Users</span>
          </router-link>
          <router-link to="/account/product" class="nav-item" active-class="active">
            <span class="icon">🛍️</span>
            <span v-if="!sidebarCollapsed">Products</span>
          </router-link>
        </div>
      </nav>
    </aside>
    
    <!-- Main Content -->
    <div class="main-content">
      <header class="topbar">
        <h1>{{ $route.name || 'Dashboard' }}</h1>
      </header>
      <div class="content-area">
        <router-view></router-view>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'SimpleLayout',
  data() {
    return {
      sidebarCollapsed: false
    }
  },
  methods: {
    toggleSidebar() {
      this.sidebarCollapsed = !this.sidebarCollapsed
    }
  }
}
</script>

<style scoped>
.app-layout {
  display: flex;
  height: 100vh;
  font-family: 'Poppins', sans-serif;
}

/* Sidebar */
.sidebar {
  width: 260px;
  background: #1e293b;
  color: white;
  transition: width 0.3s;
  display: flex;
  flex-direction: column;
}

.sidebar.collapsed {
  width: 60px;
}

.sidebar-header {
  padding: 1.5rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.sidebar-header h3 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
}

.toggle-btn {
  background: rgba(255,255,255,0.1);
  border: none;
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1.2rem;
}

.toggle-btn:hover {
  background: rgba(255,255,255,0.2);
}

.sidebar-nav {
  flex: 1;
  overflow-y: auto;
  padding: 1rem 0;
}

.nav-group {
  margin-bottom: 1.5rem;
}

.nav-group-title {
  padding: 0.5rem 1.5rem;
  font-size: 0.75rem;
  text-transform: uppercase;
  color: rgba(255,255,255,0.5);
  font-weight: 600;
}

.nav-item {
  display: flex;
  align-items: center;
  padding: 0.75rem 1.5rem;
  color: rgba(255,255,255,0.7);
  text-decoration: none;
  transition: all 0.2s;
}

.nav-item:hover,
.nav-item.active {
  background: rgba(255,255,255,0.1);
  color: white;
}

.nav-item .icon {
  font-size: 1.2rem;
  margin-right: 0.75rem;
  width: 24px;
  text-align: center;
}

/* Main Content */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #f5f5f5;
}

.topbar {
  background: white;
  padding: 1.5rem 2rem;
  border-bottom: 1px solid #e0e0e0;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.topbar h1 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
  color: #333;
  text-transform: capitalize;
}

.content-area {
  flex: 1;
  overflow-y: auto;
  padding: 2rem;
}

/* Responsive */
@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    z-index: 1000;
    left: -260px;
  }
  
  .sidebar.collapsed {
    left: 0;
    width: 260px;
  }
  
  .main-content {
    width: 100%;
  }
}
</style>

