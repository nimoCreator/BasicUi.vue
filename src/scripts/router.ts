import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useVisitsStore } from '../stores/visits'

declare module 'vue-router' {
  interface RouteMeta {
    icon?: string
    canFavorite?: boolean
    trackVisit?: boolean
    showInSitemap?: boolean
    showInNavbar?: boolean
    navbarName?: string
    navbarSection?: string
  }
}

const componentViews = import.meta.glob('../views/BasicLibrary/*.vue')

// docs page for a library component: /components/<Name> -> views/BasicLibrary/<Name>.vue
function componentRoute(name: string, icon: string): RouteRecordRaw {
  const component = componentViews[`../views/BasicLibrary/${name}.vue`]
  if (!component) throw new Error(`Missing docs view: views/BasicLibrary/${name}.vue`)
  return {
    path: `/components/${name}`,
    name: `component-${name}`,
    component,
    meta: {
      icon,
      canFavorite: true,
      trackVisit: true,
      showInSitemap: true,
      showInNavbar: true,
      // "BasicHorizontalLine" -> "Basic Horizontal Line"
      navbarName: name.replace(/(?<=[a-z])(?=[A-Z])/g, ' '),
      navbarSection: 'Components',
    },
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('../views/Home.vue'),
    meta: { 
      icon: 'mdi:home', 
      canFavorite: false, 
      trackVisit: true, 
      showInSitemap: true, 
      showInNavbar: true,
      navbarName: "Home",
      navbarSection: "Main",
    },
  },
  {
    path: '/sitemap',
    name: 'sitemap',
    component: () => import('../views/SiteMap.vue'),
    meta: { 
      icon: 'mdi:sitemap', 
      canFavorite: false, 
      trackVisit: true, 
      showInSitemap: true, 
      showInNavbar: true,
      navbarName: "Site Map",
      navbarSection: "Meta",
    },
  },
  componentRoute('BasicIcon', 'mdi:emoticon-outline'),
  componentRoute('BasicPanel', 'mdi:view-dashboard-outline'),
  componentRoute('BasicButton', 'mdi:gesture-tap-button'),
  componentRoute('BasicInput', 'mdi:form-textbox'),
  componentRoute('BasicAvatar', 'mdi:account-circle'),
  componentRoute('BasicHorizontalLine', 'mdi:minus'),
  componentRoute('BasicSection', 'mdi:format-section'),
  componentRoute('BasicCompare', 'mdi:compare-horizontal'),
  componentRoute('BasicPre', 'mdi:code-tags'),
  componentRoute('BasicParagraph', 'mdi:format-paragraph'),
  componentRoute('BasicLabel', 'mdi:label-outline'),
  {
    path: '/author',
    name: 'author',
    component: () => import('../views/Author.vue'),
    meta: { 
      icon: 'mdi:account', 
      canFavorite: false, 
      trackVisit: true, 
      showInSitemap: true, 
      showInNavbar: true,
      navbarName: "Author",
      navbarSection: "Meta",
    },
  },
]

export const router = createRouter({
  history: createWebHistory(),
  routes,
  // content scrolls inside BasicMain, not the window, so scroll the target element itself
  scrollBehavior(to) {
    if (to.hash) document.querySelector(to.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    return false
  },
})

router.afterEach((to) => {
  if (to.meta.trackVisit) {
    useVisitsStore().recordVisit(to.fullPath)
  }
})

export default router
