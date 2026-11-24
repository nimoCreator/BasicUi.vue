<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:label-outline" label="BasicLabel">
            <BasicCompare sizes="auto 1fr">
                <BasicLabel>Label</BasicLabel>
                <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>
                A short piece of text with an optional icon. <code>stylized</code> adds the
                <code>basicLabelStylized</code> class for a more prominent look.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:note" label="Examples">
            <BasicCompare sizes="auto 1fr">
                <BasicLabel stylized>Stylized</BasicLabel>
                <BasicPre syntax="vue">{{ code.stylized }}</BasicPre>
            </BasicCompare>
            <BasicCompare sizes="auto 1fr">
                <BasicLabel icon="ms:tag" label="With icon"/>
                <BasicPre syntax="vue">{{ code.icon }}</BasicPre>
            </BasicCompare>
            <BasicCompare sizes="auto 1fr">
                <BasicLabel icon="ms:star" stylized>Icon + stylized</BasicLabel>
                <BasicPre syntax="vue">{{ code.iconStylized }}</BasicPre>
            </BasicCompare>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
export default {
    name: "ComponentDocsBasicLabel",
    data() {
        return {
            code: {
                basic: '<BasicLabel>Label</BasicLabel>',
                stylized: '<BasicLabel stylized>Stylized</BasicLabel>',
                icon: '<BasicLabel icon="mdi:tag" label="With icon"/>',
                iconStylized: '<BasicLabel icon="mdi:star" stylized>Icon + stylized</BasicLabel>',
            },
        }
    },
}
</script>
