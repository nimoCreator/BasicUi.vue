<template>
    <div :class="['navBarContent', { navBarContentCollapsed: !extended }]">
        <BasicMenu :items="menuItems" :orientation="extended ? 'vertical' : 'compact'" label="Playground"/>
    </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import type { BasicMenuItem, BasicMenuLink } from '@nimo/basic-ui'
import { router, navbarGroups, type NavbarGroup } from '../scripts/router'

export default defineComponent({
    name: 'NavbarContent',
    props: {
        // wide sidebar menu or the icon rail when BasicNavbar is collapsed
        extended: { type: Boolean, default: true },
    },
    computed: {
        // routes in the order they're declared in router.ts (getRoutes() sorts them by path rank)
        routes() {
            return router.options.routes.filter((route) => route.meta?.showInNavbar)
        },
        // route meta -> BasicMenu items: plain pages first, a line, then a collapsible group per navbarGroup
        menuItems(): BasicMenuItem[] {
            const pages: BasicMenuLink[] = []
            const groups: Partial<Record<NavbarGroup, BasicMenuLink>> = {}

            this.routes.forEach((route) => {
                const meta = route.meta ?? {}
                const groupName = meta.navbarGroup as NavbarGroup | undefined
                const link: BasicMenuLink = {
                    key: route.path,
                    label: meta.navbarName ?? String(route.name),
                    icon: meta.icon,
                    color: groupName ? navbarGroups[groupName] : meta.navbarColor,
                    to: route.path,
                }
                if (!groupName) return pages.push(link)

                const group = (groups[groupName] ??= { key: `group-${groupName}`, label: groupName, children: [] })
                group.children!.push(link)
            })

            return [...pages, { type: 'separator', key: 'separator-components' }, ...Object.values(groups)]
        },
    },
})
</script>

<style scoped>
.navBarContentCollapsed {
    display: flex;
    justify-content: center;
}
/* the navbar already is the rail, so the compact menu drops its own frame */
.navBarContentCollapsed :deep(.basicMenuCompact) {
    border-color: transparent;
    background: transparent;
}
</style>
