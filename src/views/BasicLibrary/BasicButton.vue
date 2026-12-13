<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:gesture-tap-button" label="BasicButton">
            <BasicCompare sizes="auto 1fr">
                <BasicButton label="Zapisz" icon="ms:save" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>
                Button with an optional icon and label (or the default slot). Hover makes it lighter, pressing makes it darker,
                and a disabled button does not react at all. Text on buttons can't be selected.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:shape-outline" label="Styling">
            <BasicCompare v-for="s in stylings" :key="s" sizes="auto 1fr">
                <BasicButton :label="s" :styling="s" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ `<BasicButton label="${s}" styling="${s}"/>` }}</BasicPre>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="mdi:resize" label="Size">
            <BasicCompare v-for="s in sizes" :key="s" sizes="auto 1fr">
                <BasicButton :label="s" :size="s" icon="ms:bolt" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ `<BasicButton label="${s}" size="${s}" icon="ms:bolt"/>` }}</BasicPre>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="mdi:toggle-switch-outline" label="State and content">
            <BasicLabel stylized>Icon only (label becomes the tooltip)</BasicLabel>
            <BasicCompare sizes="auto 1fr">
                <BasicButton icon="ms:settings" label="Ustawienia" icon-only styling="secondary" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.iconOnly }}</BasicPre>
            </BasicCompare>
            <BasicLabel stylized>Disabled</BasicLabel>
            <BasicCompare sizes="auto 1fr">
                <BasicButton label="Disabled" disabled class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.disabled }}</BasicPre>
            </BasicCompare>
            <BasicLabel stylized>Loading</BasicLabel>
            <BasicCompare sizes="auto 1fr">
                <BasicButton label="Wyślij" icon="ms:send" :loading="loading" class="breathingSpace" @click="fakeSend"/>
                <BasicPre syntax="vue">{{ code.loading }}</BasicPre>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="mdi:flask" label="Tester">
            <BasicButton :label="`Clicked ${clicks}×`" icon="mdi:counter" styling="secondary" @click="clicks++"/>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
import type { BasicButtonStyling, BasicSize } from '@nimo/basic-ui'

export default {
    name: "ComponentDocsBasicButton",
    data() {
        return {
            clicks: 0,
            loading: false,
            stylings: ['primary', 'secondary', 'ghost', 'danger'] as BasicButtonStyling[],
            sizes: ['sm', 'md', 'lg'] as BasicSize[],
            code: {
                basic: '<BasicButton label="Zapisz" icon="ms:save"/>',
                iconOnly: '<BasicButton icon="ms:settings" label="Ustawienia" icon-only styling="secondary"/>',
                disabled: '<BasicButton label="Disabled" disabled/>',
                loading: '<BasicButton label="Wyślij" icon="ms:send" :loading="sending" @click="send"/>',
            },
        }
    },
    methods: {
        fakeSend() {
            this.loading = true
            setTimeout(() => { this.loading = false }, 1500)
        },
    },
}
</script>
