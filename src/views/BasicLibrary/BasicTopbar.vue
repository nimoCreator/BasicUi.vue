<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:page-layout-header" label="BasicTopbar">
            <div class="topbarStage">
                <BasicTopbar v-model="page" brand="BasicUI" logo="mdi:view-grid-outline" :links="links" :cta="cta"/>
            </div>
            <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            <BasicParagraph muted>
                Logo on the left, uppercase letter-spaced links, a pill call to action on the right.
                Links follow the Material state layers: a tint in the text colour on hover, stronger on keyboard focus and press,
                and the active page gets the accent colour, its own layer and a short bar under the text.
                The call to action is like <code>BasicButton</code>: lighter on hover, darker when pressed.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:tune-variant" label="Logo, icons, #end slot">
            <div class="topbarStage">
                <BasicTopbar v-model="page" brand="nimoweb" logo="ms:deployed_code" :links="iconLinks" :cta="iconCta">
                    <template #end>
                        <BasicColorSchemeSwitch/>
                    </template>
                </BasicTopbar>
            </div>
            <BasicPre syntax="vue">{{ code.extras }}</BasicPre>
            <BasicParagraph muted>
                <code>logo</code> takes any <code>BasicIcon</code> string (an image URL for a real logo), or replace the whole brand with the <code>#brand</code> slot.
                Links with <code>to</code> are router links, <code>href</code> plain links, anything else a button that sets <code>v-model</code>.
                <code>sticky</code> pins the bar to the top of whatever scrolls (with a blurred background), <code>:bordered="false"</code> drops the bottom line.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:cellphone" label="Small screens">
            <BasicParagraph muted>
                Drag the corner. As soon as the links stop fitting next to the logo and the right side, they fold into a menu behind the hamburger.
                The bar measures its own width, so it also folds inside a narrow column, not only on a phone.
            </BasicParagraph>
            <ResizeTester width="30rem" height="22rem">
                <div class="topbarFrame">
                    <BasicTopbar v-model="page" brand="BasicUI" logo="mdi:view-grid-outline" :links="links" :cta="cta"/>
                </div>
            </ResizeTester>
        </BasicPanel>

        <BasicPanel icon="mdi:flask" label="Tester">
            <BasicPre>{{ `v-model: ${page}` }}</BasicPre>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import type { BasicTopbarLink } from '@nimo/basic-ui'
import ResizeTester from '../../components/ResizeTester.vue'

const links: BasicTopbarLink[] = [
    { key: 'start', label: 'Start' },
    { key: 'docs', label: 'Dokumentacja' },
    { key: 'about', label: 'O mnie' },
    { key: 'contact', label: 'Kontakt' },
    { key: 'blog', label: 'Blog' },
]
const iconLinks: BasicTopbarLink[] = [
    { key: 'start', label: 'Start', icon: 'ms:home' },
    { key: 'docs', label: 'Korepetycje', icon: 'ms:school' },
    { key: 'about', label: 'Projekty', icon: 'ms:folder' },
    { key: 'blog', label: 'Archiwum', icon: 'ms:inventory_2', disabled: true },
]

export default defineComponent({
    name: 'ComponentDocsBasicTopbar',
    components: { ResizeTester },
    data() {
        return {
            links,
            iconLinks,
            cta: { key: 'components', label: 'Zobacz komponenty' } as BasicTopbarLink,
            iconCta: { key: 'contact', label: 'Kontakt', icon: 'ms:mail' } as BasicTopbarLink,
            page: 'docs',
            code: {
                basic: `<BasicTopbar
    v-model="page"
    brand="BasicUI" logo="mdi:view-grid-outline"
    :links="[
        { key: 'start', label: 'Start', to: '/' },
        { key: 'docs', label: 'Dokumentacja', to: '/docs' },
        { key: 'blog', label: 'Blog', href: 'https://blog.example.com' },
    ]"
    :cta="{ key: 'components', label: 'Zobacz komponenty', to: '/komponenty' }"
    sticky
/>`,
                extras: `<BasicTopbar brand="nimoweb" logo="ms:deployed_code" :links="links" :cta="{ key: 'contact', label: 'Kontakt', icon: 'ms:mail' }">
    <template #end>
        <BasicColorSchemeSwitch/>
    </template>
</BasicTopbar>`,
            },
        }
    },
})
</script>

<style scoped>
/* a strip of "page" around the demo bar, around the bar */
.topbarStage {
  overflow: hidden;
  border: 1px solid var(--bu-border);
  border-radius: var(--bu-radius);
  background: var(--bu-bg);
  padding-top: var(--unit-l);
}
.topbarFrame {
  align-self: start;
  width: 100%;
}
</style>
