<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:compare-horizontal" label="BasicCompare">
            <BasicCompare sizes="var(--unit-xxl) 1fr">
                <BasicIcon icon="mdi:heart" iconSize="unit-xl" class="breathingSpace"/>
                <BasicPre syntax="vue" styling="simplified">{{ code.basic }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>
                Puts its children side by side (or stacked). <code>sizes</code> is a grid track list,
                exposed to CSS as <code>--basicCompareSizes</code>; direction adds
                <code>basicCompareHorizontal</code> / <code>basicCompareVertical</code>.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:note" label="Examples">
            <BasicLabel stylized>horizontal, sizes="1fr 1fr"</BasicLabel>
            <BasicCompare sizes="1fr 1fr">
                <div class="compareDemoBox">A</div>
                <div class="compareDemoBox">B</div>
            </BasicCompare>

            <BasicLabel stylized>horizontal, sizes="1fr 2fr 1fr"</BasicLabel>
            <BasicCompare sizes="1fr 2fr 1fr">
                <div class="compareDemoBox">A</div>
                <div class="compareDemoBox">B</div>
                <div class="compareDemoBox">C</div>
            </BasicCompare>

            <BasicLabel stylized>vertical</BasicLabel>
            <BasicCompare direction="vertical">
                <div class="compareDemoBox">A</div>
                <div class="compareDemoBox">B</div>
            </BasicCompare>

            <BasicLabel stylized>vertical, sizes="auto 4rem"</BasicLabel>
            <BasicCompare direction="vertical" sizes="1fr auto">
                <div class="compareDemoBox">A</div>
                <div class="compareDemoBox">B</div>
            </BasicCompare>

            <BasicPre syntax="vue">{{ code.examples }}</BasicPre>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
export default {
    name: "ComponentDocsBasicCompare",
    data() {
        return {
            code: {
                basic: '<BasicCompare sizes="auto 1fr">\n  <BasicIcon icon="mdi:heart"/>\n  <BasicPre syntax="vue">...</BasicPre>\n</BasicCompare>',
                examples: '<BasicCompare sizes="1fr 2fr 1fr">...</BasicCompare>\n<BasicCompare direction="vertical" sizes="auto 4rem">...</BasicCompare>',
            },
        }
    },
}
</script>

<style scoped>
.compareDemoBox {
    padding: var(--unit-m);
    border: 1px dashed var(--panelBorder);
    text-align: center;
}
</style>
