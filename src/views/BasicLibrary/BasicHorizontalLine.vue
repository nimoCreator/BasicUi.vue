<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:minus" label="BasicHorizontalLine">
            <BasicHorizontalLine/>
            <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            <BasicParagraph>
                A horizontal separator. <code>height</code> and <code>color</code> take token names
                in dash-form (<code>unit-xs</code>, <code>accent</code>), not raw CSS values.
            </BasicParagraph>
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
