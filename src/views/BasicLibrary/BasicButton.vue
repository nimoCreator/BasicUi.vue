<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:gesture-tap-button" label="BasicButton">
            <BasicCompare sizes="auto 1fr">
                <BasicButton label="Click me" icon="mdi:heart"/>
                <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>
                A button with an optional icon and label. The label can also be passed through the default slot.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:shape-outline" label="Variants">
            <BasicLabel stylized>buttonType</BasicLabel>
            <BasicCompare sizes="auto 1fr">
                <BasicButton label="Primary" buttonType="primaryButton"/>
                <BasicPre syntax="vue">{{ code.primary }}</BasicPre>
            </BasicCompare>
            <BasicCompare sizes="auto 1fr">
                <BasicButton label="Ghost" buttonType="ghostButton"/>
                <BasicPre syntax="vue">{{ code.ghost }}</BasicPre>
            </BasicCompare>

            <BasicLabel stylized>Content</BasicLabel>
            <BasicCompare sizes="auto 1fr">
                <BasicButton icon="mdi:cog"/>
                <BasicPre syntax="vue">{{ code.iconOnly }}</BasicPre>
            </BasicCompare>
            <BasicCompare sizes="auto 1fr">
                <BasicButton label="Text only"/>
                <BasicPre syntax="vue">{{ code.textOnly }}</BasicPre>
            </BasicCompare>
            <BasicCompare sizes="auto 1fr">
                <BasicButton icon="mdi:send">Slot <b>content</b></BasicButton>
                <BasicPre syntax="vue">{{ code.slot }}</BasicPre>
            </BasicCompare>

            <BasicLabel stylized>State</BasicLabel>
            <BasicCompare sizes="auto 1fr">
                <BasicButton label="Disabled" disabled/>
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
                primary: '<BasicButton label="Primary" buttonType="primaryButton"/>',
                ghost: '<BasicButton label="Ghost" buttonType="ghostButton"/>',
                iconOnly: '<BasicButton icon="mdi:cog"/>',
                textOnly: '<BasicButton label="Text only"/>',
                slot: '<BasicButton icon="mdi:send">Slot <b>content</b></BasicButton>',
                disabled: '<BasicButton label="Disabled" disabled/>',
            },
        }
    },
}
</script>
