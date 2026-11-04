<template>
    <BasicVerticalFlex gap="unit-s" class="navBarContent">
        <BasicSection
            v-for="(sectionRoutes, sectionName) in navbarSections"
            :key="sectionName"
            :label="sectionName">
            <BasicNavlink 
                v-for="route in sectionRoutes" 
                :key="route.path" 
                :to="route.path" 
                :icon="route.meta.icon" 
                :label="String(route.meta.navbarName)"/>
        </BasicSection>
    </BasicVerticalFlex>
</template>

<script lang="ts">
import { router } from '../scripts/router'

export default {
    name: "NavbarContent",
    computed: {
        routes() {
            return router.getRoutes().filter((route) => route.meta.showInNavbar)
        },
        navbarSections() {
            const sections: Record<string, any[]> = {}
            this.routes.forEach((route) => {
                const section = route.meta.navbarSection || "Other"
                if (!sections[section]) {
                    sections[section] = []
                }
                sections[section].push(route)
            })
            return sections
        },
    },
}
</script>

<style scoped>
.navBarContent {
    height: 100%;
}

.navBarContentSchemeSwitch {
    margin-top: auto;
}
</style>
