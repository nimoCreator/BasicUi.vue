<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:label-outline" label="BasicLabel">
            <BasicCompare sizes="auto 1fr">
                <BasicLabel>Label</BasicLabel>
                <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>
                A short piece of text with an optional icon. <code>styling</code> is <code>plain</code> (default), <code>heading</code>
                (small caps title of a block) or <code>badge</code> (pill). <code>tone</code> colours it. The old <code>stylized</code> still works and means <code>heading</code>.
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
            <BasicCompare sizes="auto 1fr">
                <span class="breathingSpace labelDemoRow">
                    <BasicLabel styling="badge">Vue</BasicLabel>
                    <BasicLabel styling="badge" tone="accent">Nowe</BasicLabel>
                    <BasicLabel styling="badge" tone="success">Gotowe</BasicLabel>
                    <BasicLabel styling="badge" tone="warning">W trakcie</BasicLabel>
                    <BasicLabel styling="badge" tone="danger">Pilne</BasicLabel>
                </span>
                <BasicPre syntax="vue">{{ code.badges }}</BasicPre>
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
                badges: '<BasicLabel styling="badge" tone="accent">Nowe</BasicLabel>\n<!-- tone: neutral | accent | success | warning | danger -->',
            },
        }
    },
}
</script>

<style scoped>
.labelDemoRow {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--unit-s);
}
</style>
