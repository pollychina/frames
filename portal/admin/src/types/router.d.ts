import 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    titleKey?: string
    icon?: string
    public?: boolean
    hidden?: boolean
  }
}

export {}
