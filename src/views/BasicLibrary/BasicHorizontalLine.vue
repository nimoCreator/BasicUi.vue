<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:minus" label="BasicHorizontalLine">
            <BasicHorizontalLine/>
            <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            <BasicParagraph>
                A horizontal separator, 1px in the border colour by default. <code>height</code> takes a unit token or CSS length,
                <code>color</code> a palette name (<code>accent</code>, <code>red</code>), a <code>--variable</code> or plain CSS.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="ms:label" label="With a label">
            <BasicHorizontalLine label="lub"/>
            <BasicPre syntax="vue">{{ '<BasicHorizontalLine label="lub"/>' }}</BasicPre>
        </BasicPanel>

        <BasicPanel icon="mdi:format-line-weight" label="Heights">
            <template v-for="h in heights" :key="h">
                <BasicHorizontalLine :height="h"/>
                <BasicPre syntax="vue">{{ `<BasicHorizontalLine height="${h}"/>` }}</BasicPre>
            </template>
        </BasicPanel>

        <BasicPanel icon="mdi:palette" label="Colors">
            <template v-for="c in colors" :key="c">
                <BasicHorizontalLine :color="c" height="unit-s"/>
                <BasicPre syntax="vue">{{ `<BasicHorizontalLine color="${c}" height="unit-s"/>` }}</BasicPre>
            </template>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
export default {
    name: "ComponentDocsBasicHorizontalLine",
    data() {
        return {
            heights: ['unit-xxs', 'unit-xs', 'unit-s', 'unit-m'],
            colors: ['accent', 'red', 'green', 'gray'],
            code: {
                basic: '<BasicHorizontalLine/>',
            },
        }
    },
}
</script>
