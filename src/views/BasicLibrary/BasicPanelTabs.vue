<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanelTabs v-model="tab" :tabs="tabs" icon="ms:tab" label="BasicPanelTabs" :menu="menu">
            <template #profile>
                <BasicVerticalFlex gap="unit-m">
                    <span class="panelTabsDemoRow">
                        <BasicAvatar name="Anna Kowalska" size="52px" frame/>
                        <span>
                            <b>Anna Kowalska</b><br>
                            <BasicLabel icon="ms:schedule">Ostatnio: dziś</BasicLabel>
                        </span>
                    </span>
                    <BasicParagraph muted>Every tab is its own slot named after the tab's <code>key</code>. It renders only when it's opened.</BasicParagraph>
                </BasicVerticalFlex>
            </template>
            <template #tasks>
                <BasicVerticalFlex gap="unit-s">
                    <BasicCheckbox v-model="tasks.a" label="Przygotować kartę pracy"/>
                    <BasicCheckbox v-model="tasks.b" label="Sprawdzić zadania domowe"/>
                    <BasicCheckbox v-model="tasks.c" label="Odpisać na wiadomości"/>
                </BasicVerticalFlex>
            </template>
            <template #code>
                <BasicPre syntax="vue">{{ code.slots }}</BasicPre>
            </template>
        </BasicPanelTabs>

        <BasicPanelTabs :tabs="componentTabs" keep-alive icon="ms:view_carousel" label="Components + keep-alive" tint="accent">
        </BasicPanelTabs>

        <BasicPanel icon="ms:info" label="How it works">
            <BasicParagraph>
                <code>BasicPanelTabs</code> is a <code>BasicPanel</code> with a tab bar, so <code>label</code>, <code>icon</code>, <code>menu</code>,
                <code>tint</code> and <code>collapsable</code> work the same. A tab is either a slot (<code>#key</code>) or a
                <code>component</code> rendered with its <code>props</code>. <code>keep-alive</code> keeps visited tabs mounted, so a counter or a half-filled form survives switching.
                Arrow keys, Home and End move between tabs.
            </BasicParagraph>
            <BasicPre syntax="ts">{{ code.components }}</BasicPre>
            <BasicPre>{{ `v-model: ${tab}` }}</BasicPre>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
import { defineComponent, h, markRaw } from 'vue'
import type { BasicDropdownItem, BasicTab } from '@nimo/basic-ui'

// a tiny component with its own state, to show that keep-alive keeps it
const Counter = markRaw(defineComponent({
    props: { label: { type: String, default: 'Licznik' } },
    data: () => ({ count: 0 }),
    render() {
        return h('div', { class: 'panelTabsDemoRow' }, [
            h('span', `${this.label}: ${this.count}`),
            h('button', { class: 'panelTabsDemoButton', type: 'button', onClick: () => this.count++ }, '+1'),
        ])
    },
}))

const menu: BasicDropdownItem[] = [
    { key: 'edit', label: 'Edytuj profil', icon: 'ms:edit' },
    { type: 'separator' },
    { key: 'logout', label: 'Wyloguj', icon: 'ms:logout', danger: true },
]

export default defineComponent({
    name: 'ComponentDocsBasicPanelTabs',
    data() {
        return {
            tab: 'profile',
            menu,
            tasks: { a: true, b: false, c: false },
            tabs: [
                { key: 'profile', label: 'Profil', icon: 'ms:person' },
                { key: 'tasks', label: 'Zadania', icon: 'ms:checklist', badge: 3 },
                { key: 'code', label: 'Kod', icon: 'ms:code' },
                { key: 'locked', label: 'Wkrótce', icon: 'ms:lock', disabled: true },
            ] as BasicTab[],
            componentTabs: [
                { key: 'one', label: 'Pierwszy', component: Counter, props: { label: 'Licznik A' } },
                { key: 'two', label: 'Drugi', component: Counter, props: { label: 'Licznik B' } },
            ] as BasicTab[],
            code: {
                slots: `<BasicPanelTabs v-model="tab" label="Konto" :tabs="[
    { key: 'profile', label: 'Profil', icon: 'ms:person' },
    { key: 'tasks', label: 'Zadania', badge: 3 },
    { key: 'locked', label: 'Wkrótce', disabled: true },
]">
    <template #profile>...</template>
    <template #tasks>...</template>
</BasicPanelTabs>`,
                components: `import { markRaw } from 'vue'

// markRaw: components shouldn't become reactive
tabs: [
    { key: 'stats', label: 'Statystyki', component: markRaw(StatsView), props: { userId } },
    { key: 'settings', label: 'Ustawienia', component: markRaw(SettingsView) },
]

<BasicPanelTabs :tabs="tabs" keep-alive label="Panel"/>`,
            },
        }
    },
})
</script>

<style scoped>
:deep(.panelTabsDemoRow) {
    display: flex;
    align-items: center;
    gap: var(--unit-m);
}
:deep(.panelTabsDemoButton) {
    padding: 0.25rem 0.75rem;
    border-radius: var(--bu-radius-pill);
    border: 1px solid var(--bu-border);
    background: var(--bu-surface-raised);
    color: var(--bu-text);
    font: inherit;
    cursor: pointer;
}
</style>
