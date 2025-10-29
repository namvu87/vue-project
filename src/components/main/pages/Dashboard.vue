<template>
  <div class="dashboard">
    <div class="container-fluid p-5">
      <h1 class="mb-4">Dashboard</h1>
      
      <div class="row">
        <div class="col-md-4">
          <div class="card shadow-sm">
            <div class="card-body">
              <h5 class="card-title">Total Users</h5>
              <h2 class="text-primary">1,234</h2>
            </div>
          </div>
        </div>
        
        <div class="col-md-4">
          <div class="card shadow-sm">
            <div class="card-body">
              <h5 class="card-title">Total Orders</h5>
              <h2 class="text-success">5,678</h2>
            </div>
          </div>
        </div>
        
        <div class="col-md-4">
          <div class="card shadow-sm">
            <div class="card-body">
              <h5 class="card-title">Revenue</h5>
              <h2 class="text-info">$89,012</h2>
            </div>
          </div>
        </div>
      </div>
      
      <div class="row mt-4">
        <div class="col-12">
          <div class="card shadow-sm">
            <div class="card-body">
              <h5 class="card-title">Welcome to Dashboard</h5>
              <p class="card-text">This is a simplified dashboard page. You can customize it as needed.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "dashboard"
}
</script>

<style scoped>
.dashboard {
  min-height: 100vh;
  background: #f5f5f5;
}

.card {
  border: none;
  border-radius: 8px;
}

.shadow-sm {
  box-shadow: 0 2px 4px rgba(0,0,0,0.1) !important;
}

.mt-4 {
  margin-top: 1.5rem !important;
}

.mb-4 {
  margin-bottom: 1.5rem !important;
}

.text-primary {
  color: #007bff !important;
}

.text-success {
  color: #28a745 !important;
}

.text-info {
  color: #17a2b8 !important;
}
</style>
