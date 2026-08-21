import type { RouteRecordRaw } from 'vue-router'

import AppView from '@/layout/components/app-view.vue'

const placeholder = () => import('@/views/placeholder/index.vue')

export const adminRoutes: RouteRecordRaw[] = [
  {
    path: 'gateway',
    component: AppView,
    redirect: '/gateway/api',
    meta: { titleKey: 'menu.gateway', icon: 'Share' },
    children: [
      {
        path: 'api',
        name: 'GatewayApi',
        component: placeholder,
        meta: { titleKey: 'menu.gatewayApi' },
      },
      {
        path: 'api-model',
        name: 'GatewayApiModel',
        component: placeholder,
        meta: { titleKey: 'menu.gatewayApiModel' },
      },
      {
        path: 'model',
        name: 'GatewayModel',
        component: placeholder,
        meta: { titleKey: 'menu.gatewayModel' },
      },
    ],
  },
  {
    path: 'provider',
    component: AppView,
    redirect: '/provider/list',
    meta: { titleKey: 'menu.provider', icon: 'OfficeBuilding' },
    children: [
      {
        path: 'list',
        name: 'ProviderList',
        component: placeholder,
        meta: { titleKey: 'menu.providerList' },
      },
      {
        path: 'account',
        name: 'ProviderAccount',
        component: placeholder,
        meta: { titleKey: 'menu.providerAccount' },
      },
      {
        path: 'api',
        name: 'ProviderApi',
        component: placeholder,
        meta: { titleKey: 'menu.providerApi' },
      },
      {
        path: 'api-model',
        name: 'ProviderApiModel',
        component: placeholder,
        meta: { titleKey: 'menu.providerApiModel' },
      },
      {
        path: 'model',
        name: 'ProviderModel',
        component: placeholder,
        meta: { titleKey: 'menu.providerModel' },
      },
    ],
  },
  {
    path: 'route',
    component: AppView,
    redirect: '/route/api-model',
    meta: { titleKey: 'menu.route', icon: 'Guide' },
    children: [
      {
        path: 'api-model',
        name: 'RouteApiModel',
        component: placeholder,
        meta: { titleKey: 'menu.routeApiModel' },
      },
    ],
  },
  {
    path: 'proxy',
    component: AppView,
    redirect: '/proxy/object',
    meta: { titleKey: 'menu.proxy', icon: 'Switch' },
    children: [
      {
        path: 'object',
        name: 'ProxyObject',
        component: placeholder,
        meta: { titleKey: 'menu.proxyObject' },
      },
      {
        path: 'route',
        name: 'ProxyRoute',
        component: placeholder,
        meta: { titleKey: 'menu.proxyRoute' },
      },
    ],
  },
  {
    path: 'system',
    component: AppView,
    redirect: '/system/user',
    meta: { titleKey: 'menu.system', icon: 'Setting' },
    children: [
      {
        path: 'user',
        name: 'SystemUser',
        component: placeholder,
        meta: { titleKey: 'menu.systemUser' },
      },
    ],
  },
]
