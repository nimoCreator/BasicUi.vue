<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="ms:menu" label="BasicMenu">
            <BasicLabel styling="heading">orientation="horizontal"</BasicLabel>
            <BasicMenu v-model="section" :items="items" orientation="horizontal"/>
            <BasicPre syntax="vue">{{ code.horizontal }}</BasicPre>
            <BasicParagraph muted>
                Items with <code>to</code> become router links (and get the active look from vue-router), <code>href</code> makes a normal link,
                anything else is a button that sets <code>v-model</code>.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:tune-variant" label="Vertical and compact">
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicMenu v-model="section" :items="items" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.vertical }}</BasicPre>
            </BasicCompare>
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <span class="breathingSpace"><BasicMenu v-model="section" :items="items" orientation="compact"/></span>
                <BasicPre syntax="vue">{{ code.compact }}</BasicPre>
            </BasicCompare>
            <BasicParagraph muted>
                <code>compact</code> is the round icon rail from nimoweb and Binary Game: a bar next to the active icon and the name in a tooltip.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:file-tree-outline" label="Groups, colors and badges">
            <BasicCompare sizes="minmax(16rem, 1fr) minmax(0, 1fr)">
                <BasicMenu v-model="section" :items="groupedItems" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.groups }}</BasicPre>
            </BasicCompare>
            <BasicParagraph muted>
                Items take a <code>color</code> for the icon, a <code>dot</code> (colored square instead of an icon), a <code>badge</code> count and a <code>shortcut</code> hint.
                <code>{ type: 'separator' }</code> draws a line (edge to edge inside <code>BasicNavbar</code>), <code>{ type: 'heading' }</code> a small caption,
                and an item with <code>children</code> is a collapsible group (opens by itself when the active entry is inside, <code>open: true</code> opens it from the start).
                Hover, focus and press use Material state layers (8 / 12 / 16% overlay). In <code>compact</code> a group becomes a small dash and the label moves to a tooltip.
            </BasicParagraph>
            <BasicCompare sizes="minmax(16rem, 1fr) minmax(0, 1fr)">
                <span class="breathingSpace"><BasicMenu v-model="section" :items="groupedItems" orientation="compact"/></span>
                <BasicPre syntax="vue">{{ code.groupsCompact }}</BasicPre>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="mdi:flask" label="Tester">
            <BasicPre>{{ `v-model: ${section}` }}</BasicPre>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import type { BasicMenuItem } from '@nimo/basic-ui'

const items: BasicMenuItem[] = [
    { key: 'home', label: 'Start', icon: 'ms:home' },
    { key: 'tutoring', label: 'Korepetycje', icon: 'ms:school' },
    { key: 'projects', label: 'Projekty', icon: 'ms:folder', badge: 2 },
    { key: 'archive', label: 'Archiwum', icon: 'ms:inventory_2', disabled: true },
]

const groupedItems: BasicMenuItem[] = [
    { key: 'chats', label: 'Wiadomości', icon: 'ms:chat', color: 'blue' },
    { key: 'search', label: 'Szukaj', icon: 'ms:search', color: 'green', shortcut: '⌘ F' },
    { key: 'subscription', label: 'Subskrypcja', icon: 'ms:credit_card', color: 'pink' },
    { key: 'updates', label: 'Nowości i FAQ', icon: 'ms:graphic_eq', color: 'orange' },
    { key: 'settings', label: 'Ustawienia', icon: 'ms:settings', color: 'violet' },
    { type: 'separator', key: 'sep' },
    {
        key: 'chat-list', label: 'Listy', open: true,
        children: [
            { key: 'welcome', label: 'Na start', dot: 'grayDark', badge: 48 },
            { key: 'production', label: 'Projekty klientów', dot: 'violet', badge: 16 },
            { key: 'favorites', label: 'Ulubione', dot: 'blue', badge: 8 },
            { key: 'archived', label: 'Archiwum', dot: 'orange', badge: 128 },
        ],
    },
]

export default defineComponent({
    name: 'ComponentDocsBasicMenu',
    data() {
        return {
            items,
            groupedItems,
            section: 'chats',
            code: {
                horizontal: `<BasicMenu v-model="section" orientation="horizontal" :items="[
    { key: 'home', label: 'Start', icon: 'ms:home' },
    { key: 'projects', label: 'Projekty', icon: 'ms:folder', badge: 2 },
    { key: 'blog', label: 'Blog', to: '/blog' },
]"/>`,
                vertical: '<BasicMenu v-model="section" :items="items"/>',
                compact: '<BasicMenu v-model="section" :items="items" orientation="compact"/>',
                groupsCompact: '<BasicMenu v-model="section" :items="items" orientation="compact"/>',
                groups: `<BasicMenu v-model="section" :items="[
    { key: 'chats', label: 'Wiadomości', icon: 'ms:chat', color: 'blue' },
    { key: 'search', label: 'Szukaj', icon: 'ms:search', color: 'green', shortcut: '⌘ F' },
    { type: 'separator', key: 'sep' },
    {
        key: 'chat-list', label: 'Listy', open: true,
        children: [
            { key: 'welcome', label: 'Na start', dot: 'grayDark', badge: 48 },
            { key: 'favorites', label: 'Ulubione', dot: 'blue', badge: 8 },
        ],
    },
]"/>`,
            },
        }
    },
})
</script>
