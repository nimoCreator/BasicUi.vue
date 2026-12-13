<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:arrow-expand-horizontal" label="BasicMarquee">
            <BasicMarquee heading="Zbudowane z BasicUI" :items="logos"/>
            <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            <BasicParagraph muted>
                An endless strip: the list is copied as many times as it takes to cover the width, so it never runs out, whatever the screen size.
                <code>speed</code> is in pixels per second, so a short and a long list move at the same pace.
                It stops on hover (and while a link inside has keyboard focus), and with <code>prefers-reduced-motion</code> it stands still and wraps instead.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:tune-variant" label="Options">
            <BasicLabel styling="heading">direction="right" :speed="80" :grayscale="false"</BasicLabel>
            <BasicMarquee :items="colorLogos" direction="right" :speed="80" :grayscale="false"/>
            <BasicLabel styling="heading">:show-labels="false" icon-size="unit-xl"</BasicLabel>
            <BasicMarquee :items="logos" :show-labels="false" icon-size="unit-xl" gap="unit-xl"/>
            <BasicLabel styling="heading">:fade="false" :pause-on-hover="false"</BasicLabel>
            <BasicMarquee :items="logos" :fade="false" :pause-on-hover="false" :speed="25"/>
            <BasicPre syntax="vue">{{ code.options }}</BasicPre>
            <BasicParagraph muted>
                <code>icon</code> takes anything <code>BasicIcon</code> does, so a real logo is just an image URL.
                With <code>href</code> or <code>to</code> an item becomes a link and gets the Material state layer on hover, focus and press.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:puzzle-outline" label="Own content (default slot)">
            <BasicMarquee label="Technologie" :speed="30" :grayscale="false">
                <BasicLabel v-for="tech in techs" :key="tech" styling="badge">{{ tech }}</BasicLabel>
            </BasicMarquee>
            <BasicPre syntax="vue">{{ code.slot }}</BasicPre>
        </BasicPanel>

        <BasicPanel icon="mdi:flask" label="Tester">
            <BasicLabel styling="heading">Szerokość</BasicLabel>
            <ResizeTester>
                <BasicMarquee heading="Zbudowane z BasicUI" :items="logos" :speed="speed"/>
            </ResizeTester>
            <BasicSlider v-model="speed" :min="10" :max="200" :step="5" label="speed" unit="px/s" target-label=""/>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import type { BasicMarqueeItem } from '@nimo/basic-ui'
import ResizeTester from '../../components/ResizeTester.vue'

const logos: BasicMarqueeItem[] = [
    { key: 'nimoweb', label: 'nimoweb', icon: 'mdi:web' },
    { key: 'progresstodo', label: 'ProgressToDo', icon: 'mdi:checkbox-marked-circle-outline' },
    { key: 'binarygame', label: 'Binary Game', icon: 'mdi:numeric-1-box-outline' },
    { key: 'basicui', label: 'BasicUI', icon: 'mdi:view-grid-outline' },
    { key: 'anonimus', label: 'anoNIMus', icon: 'mdi:incognito' },
    { key: 'playground', label: 'Playground', icon: 'mdi:flask-outline' },
]

// the palette colours as raw SVG, to show that logos keep their colours with :grayscale="false"
const dot = (color: string) => `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="var(--${color})"/></svg>`
const colorLogos: BasicMarqueeItem[] = [
    { key: 'red', label: 'Red', icon: dot('red'), href: 'https://example.com' },
    { key: 'teal', label: 'Teal', icon: dot('teal'), href: 'https://example.com' },
    { key: 'blue', label: 'Blue', icon: dot('blue'), href: 'https://example.com' },
    { key: 'violet', label: 'Violet', icon: dot('violet'), href: 'https://example.com' },
    { key: 'orange', label: 'Orange', icon: dot('orange'), href: 'https://example.com' },
]

export default defineComponent({
    name: 'ComponentDocsBasicMarquee',
    components: { ResizeTester },
    data() {
        return {
            logos,
            colorLogos,
            techs: ['Vue 3', 'TypeScript', 'Vite', 'Pinia', 'Vue Router', 'CSS', 'PHP', 'MySQL'],
            speed: 40,
            code: {
                basic: `<BasicMarquee heading="Zbudowane z BasicUI" :items="[
    { key: 'nimoweb', label: 'nimoweb', icon: 'mdi:web', href: 'https://nimoweb.pl' },
    { key: 'progresstodo', label: 'ProgressToDo', icon: '/logos/progresstodo.svg' },
    { key: 'binarygame', label: 'Binary Game', icon: 'mdi:numeric-1-box-outline' },
]"/>`,
                options: `<BasicMarquee :items="logos" direction="right" :speed="80" :grayscale="false"/>
<BasicMarquee :items="logos" :show-labels="false" icon-size="unit-xl" gap="unit-xl"/>
<BasicMarquee :items="logos" :fade="false" :pause-on-hover="false" :speed="25"/>`,
                slot: `<BasicMarquee label="Technologie" :speed="30" :grayscale="false">
    <BasicLabel v-for="tech in techs" :key="tech" styling="badge">{{ tech }}</BasicLabel>
</BasicMarquee>`,
            },
        }
    },
})
</script>
