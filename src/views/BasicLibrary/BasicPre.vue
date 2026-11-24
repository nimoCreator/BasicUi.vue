<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:code-tags" label="BasicPre">
            <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            <BasicParagraph>
                Preformatted code block. <code>syntax</code> sets <code>data-syntax</code> on the
                <code>&lt;pre&gt;</code> and <code>language-*</code> on the inner <code>&lt;code&gt;</code>,
                so a highlighter can hook in later. Pass code as a string with <code v-pre>{{ }}</code>
                to avoid escaping <code>&lt;</code>.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:note" label="Examples">
            <BasicLabel stylized>vue</BasicLabel>
            <BasicPre syntax="vue">{{ samples.vue }}</BasicPre>

            <BasicLabel stylized>ts</BasicLabel>
            <BasicPre syntax="ts">{{ samples.ts }}</BasicPre>

            <BasicLabel stylized>css</BasicLabel>
            <BasicPre syntax="css">{{ samples.css }}</BasicPre>

            <BasicLabel stylized>no syntax</BasicLabel>
            <BasicPre>{{ samples.plain }}</BasicPre>

            <BasicLabel stylized>long line</BasicLabel>
            <BasicPre>{{ samples.long }}</BasicPre>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
export default {
    name: "ComponentDocsBasicPre",
    data() {
        return {
            code: {
                basic: '<BasicPre syntax="vue">{{ code }}</BasicPre>',
            },
            samples: {
                vue: '<template>\n  <BasicPanel icon="mdi:heart" label="Hello">\n    Inner text\n  </BasicPanel>\n</template>',
                ts: "const greet = (name: string): string => `Hello, ${name}!`\nconsole.log(greet('BasicUi'))",
                css: '.basicPanel {\n  padding: var(--basicPanelPadding);\n}',
                plain: 'Just some\n    preformatted\n        text',
                long: 'x'.repeat(240),
            },
        }
    },
}
</script>
