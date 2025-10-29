import { middleware } from 'vue-router-middleware';

export default [
	...middleware([], [
		{
			path: 'order',
			name: 'om.order.index',
			component: () => import('@/components/om/pages/order/list/Index')
		},
		{
			path: 'order/edit/:id',
			name: 'om.order.edit',
			component: () => import('@/components/om/pages/order/edit/Edit')
		},
		{
			path: 'order/create',
			name: 'om.order.create',
			component: () => import('@/components/om/pages/order/create/Create')
		},
		{
			path: 'order/detail/:id',
			name: 'om.order.detail',
			component: () => import('@/components/om/pages/order/detail/OrderDetail')
		},
		{
			path: 'order-cancel-reasons',
			name: 'om.order-cancel-reasons.index',
			component: () => import('@/components/om/pages/order-cancel-reason/Index')
		},
		{
			path: 'marketing/channels',
			name: 'om.channels.index',
			component: () => import('@/components/om/pages/marketing/channel/Manager')
		},
		{
			path: 'marketing/payment-accounts',
			name: 'om.payment_accounts.index',
			component: () => import('@/components/om/pages/marketing/payment_account/Index')
		},
		{
			path: 'marketing/campaigns',
			name: 'om.campaigns.index',
			component: () => import('@/components/om/pages/marketing/campaign/Index')
		},
		{
			path: 'marketing/leads',
			name: 'om.leads.index',
			component: () => import('@/components/om/pages/marketing/lead/Marketing')
		},
		{
			path: 'marketing/sale-leads',
			name: 'om.leads.sale_lead',
			component: () => import('@/components/om/pages/marketing/lead/SaleLead')
		},
		{
			path: 'marketing/sale',
			name: 'om.leads.sale',
			component: () => import('@/components/om/pages/marketing/lead/Sale')
		},
		{
			path: 'mission',
			name: 'om.mission.index',
			component: () => import('@/components/om/pages/mission/Index')
		},
		{
			path: 'order/statuses',
			name: 'om.order.statuses',
			component: () => import('@/components/om/pages/order/status/Index'),
		},
		{
			path: 'shipping-providers',
			name: 'om.shipping-providers.index',
			component: () => import('@/components/om/pages/shipping-provider/ManagerShippingProvider')
		},
		{
			path: 'order/print-forms',
			name: 'om.order.print_forms',
			component: () => import('@/components/om/pages/order/print/Index'),
		},
		{
			path: 'order/print-forms/create',
			name: 'om.order.print_forms.create',
			component: () => import('@/components/om/pages/order/print/Create'),
		},
		{
			path: 'order/print-forms/:id/update',
			name: 'om.order.print_forms.update',
			component: () => import('@/components/om/pages/order/print/Update'),
		},
	]),
]
