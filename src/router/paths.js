// Routes configuration
const routes = [
  {
    path: '/',
    component: () => import('@/components/layout/SimpleLayout.vue'),
    children: [
      {
        path: '',
        name: 'dashboard',
        component: () => import('@/components/main/pages/Dashboard.vue')
      },
      {
        path: 'om/order',
        name: 'om.order.index',
        component: () => import('@/components/om/pages/order/list/Index.vue')
      },
      {
        path: 'om/marketing/leads',
        name: 'om.leads.index',
        component: () => import('@/components/om/pages/marketing/lead/Marketing.vue')
      },
      {
        path: 'inventory/export',
        name: 'inv.export',
        component: () => import('@/components/inventory/pages/exports/index/Index.vue')
      },
      {
        path: 'inventory/import',
        name: 'inv.import',
        component: () => import('@/components/inventory/pages/imports/list/List.vue')
      },
      {
        path: 'account/users',
        name: 'account.users',
        component: () => import('@/components/account/pages/user/UserIndex.vue')
      },
      {
        path: 'account/product',
        name: 'account.product',
        component: () => import('@/components/account/pages/product/ProductIndex.vue')
      }
    ]
  }
]

export default routes
