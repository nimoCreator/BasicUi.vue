<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="ms:more_horiz" label="BasicPanel z menu" :menu="menu" @menu-select="last = $event.key">
            <BasicParagraph>
                Click "…" in the corner. Items come from the <code>menu</code> prop:
                headings, items with an icon and a shortcut, separators and a <code>danger</code> item. Arrows, Home/End and Esc work.
            </BasicParagraph>
            <BasicPre>{{ last ? `menuSelect: ${last}` : 'nothing selected yet' }}</BasicPre>
            <BasicPre syntax="vue">{{ code.panel }}</BasicPre>
        </BasicPanel>

        <BasicPanel icon="ms:list" label="BasicDropdown">
            <BasicCompare sizes="auto 1fr">
                <BasicDropdown :items="menu" align="left" class="breathingSpace" @select="last = $event.key"/>
                <BasicPre syntax="vue">{{ code.dropdown }}</BasicPre>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="ms:widgets" label="Custom content (#menu slot)">
            <template #menu="{ close }">
                <BasicVerticalFlex gap="unit-s" style="padding: var(--unit-m)">
                    <BasicToggle v-model="compact" label="Widok kompaktowy"/>
                    <BasicButton label="Gotowe" size="sm" @click="close()"/>
                </BasicVerticalFlex>
            </template>
            <BasicParagraph>The <code>#menu</code> slot puts anything inside the dropdown and gets a <code>close</code> function.</BasicParagraph>
            <BasicPre syntax="vue">{{ code.slot }}</BasicPre>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
import type { BasicDropdownItem } from '@nimo/basic-ui'

const menu: BasicDropdownItem[] = [
    { type: 'heading', label: 'Lista' },
    { key: 'add', label: 'Dodaj zadanie', icon: 'ms:add', shortcut: 'N' },
    { key: 'rename', label: 'Zmień nazwę', icon: 'ms:edit' },
    { key: 'color', label: 'Kolor panelu', icon: 'ms:palette' },
    { type: 'separator' },
    { key: 'checkAll', label: 'Odhacz wszystko', icon: 'ms:done_all' },
    { key: 'archive', label: 'Archiwizuj', icon: 'ms:archive', disabled: true },
    { type: 'separator' },
    { key: 'delete', label: 'Usuń listę', icon: 'ms:delete', danger: true },
]

export default {
    name: "ComponentDocsBasicDropdown",
    data() {
        return {
            menu,
            last: '',
            compact: false,
            code: {
                panel: `<BasicPanel label="Lista" :menu="[
  { type: 'heading', label: 'Lista' },
  { key: 'add', label: 'Dodaj zadanie', icon: 'ms:add', shortcut: 'N' },
  { type: 'separator' },
  { key: 'delete', label: 'Usuń listę', icon: 'ms:delete', danger: true },
]" @menu-select="onMenu">...</BasicPanel>`,
                dropdown: '<BasicDropdown :items="menu" align="left" @select="onSelect"/>',
                slot: `<BasicPanel label="...">
  <template #menu="{ close }">
    <BasicToggle v-model="compact" label="Widok kompaktowy"/>
    <BasicButton label="Gotowe" size="sm" @click="close()"/>
  </template>
</BasicPanel>`,
            },
        }
    },
}
</script>
