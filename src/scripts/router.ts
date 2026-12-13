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
    navbarGroup?: string
    navbarColor?: string
  }
}

// collapsible groups of the "Components" part of the side menu, in this order, with the color of their icons
export type NavbarGroup = 'Basic content' | 'Basic layout' | 'Basic actions' | 'Basic form'
export const navbarGroups: Record<NavbarGroup, string> = {
  'Basic content': 'cyan',
  'Basic layout': 'violet',
  'Basic actions': 'orange',
  'Basic form': 'green',
}

const componentViews = import.meta.glob('../views/BasicLibrary/*.vue')

// docs page for a library component: /components/<Name> -> views/BasicLibrary/<Name>.vue
function componentRoute(name: string, icon: string, group: NavbarGroup): RouteRecordRaw {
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
      navbarName: name,
      navbarSection: 'Components',
      navbarGroup: group,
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
      navbarColor: 'blue',
      canFavorite: false, 
      trackVisit: true, 
      showInSitemap: true, 
      showInNavbar: true,
      navbarName: "Home",
      navbarSection: "Main",
    },
  },
  // Basic content
  componentRoute('BasicIcon', 'mdi:emoticon-outline', 'Basic content'),
  componentRoute('BasicLabel', 'mdi:label-outline', 'Basic content'),
  componentRoute('BasicParagraph', 'mdi:format-paragraph', 'Basic content'),
  componentRoute('BasicPre', 'mdi:code-tags', 'Basic content'),
  componentRoute('BasicAvatar', 'mdi:account-circle', 'Basic content'),
  componentRoute('BasicMarquee', 'mdi:arrow-expand-horizontal', 'Basic content'),
  // Basic layout
  componentRoute('BasicPanel', 'mdi:view-dashboard-outline', 'Basic layout'),
  componentRoute('BasicPanelTabs', 'mdi:tab', 'Basic layout'),
  componentRoute('BasicSection', 'mdi:format-section', 'Basic layout'),
  componentRoute('BasicCompare', 'mdi:compare-horizontal', 'Basic layout'),
  componentRoute('BasicHorizontalLine', 'mdi:minus', 'Basic layout'),
  componentRoute('BasicModal', 'mdi:window-maximize', 'Basic layout'),
  componentRoute('BasicTopbar', 'mdi:page-layout-header', 'Basic layout'),
  // Basic actions
  componentRoute('BasicButton', 'mdi:gesture-tap-button', 'Basic actions'),
  componentRoute('BasicDropdown', 'mdi:dots-horizontal', 'Basic actions'),
  componentRoute('BasicMenu', 'mdi:menu', 'Basic actions'),
  // Basic form
  componentRoute('BasicForm', 'mdi:form-select', 'Basic form'),
  componentRoute('BasicInput', 'mdi:form-textbox', 'Basic form'),
  componentRoute('BasicSelect', 'mdi:form-dropdown', 'Basic form'),
  componentRoute('BasicCheckbox', 'mdi:checkbox-marked-outline', 'Basic form'),
  componentRoute('BasicToggle', 'mdi:toggle-switch-outline', 'Basic form'),
  componentRoute('BasicSlider', 'mdi:tune-vertical-variant', 'Basic form'),
  componentRoute('BasicFileUpload', 'mdi:file-upload-outline', 'Basic form'),
  {
    path: '/sitemap',
    name: 'sitemap',
    component: () => import('../views/SiteMap.vue'),
    meta: { 
      icon: 'mdi:sitemap', 
      navbarColor: 'green',
      canFavorite: false, 
      trackVisit: true, 
      showInSitemap: true, 
      showInNavbar: true,
      navbarName: "Site Map",
      navbarSection: "Meta",
    },
  },
  {
    path: '/author',
    name: 'author',
    component: () => import('../views/Author.vue'),
    meta: { 
      icon: 'mdi:account', 
      navbarColor: 'violet',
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
