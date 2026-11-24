<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:gesture-tap-button" label="BasicButton">
            <BasicCompare sizes="auto 1fr">
                <BasicButton label="Click me" icon="mdi:heart" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>
                A button with an optional icon and label. The label can also be passed through the default slot.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:shape-outline" label="Variants">
            <BasicLabel stylized>styling</BasicLabel>
            <BasicCompare sizes="auto 1fr">
                <BasicButton label="Primary" styling="primary" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.primary }}</BasicPre>
            </BasicCompare>
            <BasicCompare sizes="auto 1fr">
                <BasicButton label="Ghost" styling="ghost" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.ghost }}</BasicPre>
            </BasicCompare>

            <BasicLabel stylized>Content</BasicLabel>
            <BasicCompare sizes="auto 1fr">
                <BasicButton icon="mdi:cog" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.iconOnly }}</BasicPre>
            </BasicCompare>
            <BasicCompare sizes="auto 1fr">
                <BasicButton label="Text only" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.textOnly }}</BasicPre>
            </BasicCompare>
            <BasicCompare sizes="auto 1fr">
                <BasicButton icon="mdi:send" class="breathingSpace">Slot <b>content</b></BasicButton>
                <BasicPre syntax="vue">{{ code.slot }}</BasicPre>
            </BasicCompare>

            <BasicLabel stylized>State</BasicLabel>
            <BasicCompare sizes="auto 1fr">
                <BasicButton label="Disabled" disabled class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.disabled }}</BasicPre>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="mdi:flask" label="Tester">
            <BasicButton :label="`Clicked ${clicks}×`" icon="mdi:counter" @click="clicks++"/>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
export default {
    name: "ComponentDocsBasicButton",
    data() {
        return {
            clicks: 0,
            code: {
                basic: '<BasicButton label="Click me" icon="mdi:heart"/>',
                primary: '<BasicButton label="Primary" styling="primary"/>',
                ghost: '<BasicButton label="Ghost" styling="ghost"/>',
                iconOnly: '<BasicButton icon="mdi:cog"/>',
                textOnly: '<BasicButton label="Text only"/>',
                slot: '<BasicButton icon="mdi:send">Slot <b>content</b></BasicButton>',
                disabled: '<BasicButton label="Disabled" disabled/>',
            },
        }
    },
}
</script>
