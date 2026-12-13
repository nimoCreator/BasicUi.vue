<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="ms:toggle_on" label="BasicToggle">
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicToggle v-model="animations" label="Animacje" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>
                On/off switch with <code>v-model</code> (boolean). A real checkbox sits underneath, so it works with the keyboard, in forms and with screen readers.
            </BasicParagraph>
        </BasicPanel>
        <BasicPanel icon="mdi:tune-variant" label="Options">
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicToggle v-model="small" size="sm" label="Mały (sm)" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.small }}</BasicPre>
            </BasicCompare>
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicToggle disabled label="Wyłączony" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.disabled }}</BasicPre>
            </BasicCompare>
        </BasicPanel>
        <BasicPanel icon="mdi:flask" label="Tester">
            <BasicPre>{{ JSON.stringify({ animations, small }) }}</BasicPre>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
export default {
    name: "ComponentDocsBasicToggle",
    data() {
        return {
            animations: true,
            small: false,
            code: {
                basic: '<BasicToggle v-model="animations" label="Animacje"/>',
                small: '<BasicToggle v-model="value" size="sm" label="Mały (sm)"/>',
                disabled: '<BasicToggle disabled label="Wyłączony"/>',
            },
        }
    },
}
</script>
