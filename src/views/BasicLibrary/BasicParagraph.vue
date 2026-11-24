<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:format-paragraph" label="BasicParagraph">
            <BasicParagraph>
                A plain paragraph of text.
            </BasicParagraph>
            <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
        </BasicPanel>

        <BasicPanel icon="mdi:note" label="Examples">
            <BasicLabel stylized>Multiple paragraphs</BasicLabel>
            <BasicParagraph>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer posuere erat a ante
                venenatis dapibus posuere velit aliquet. Donec ullamcorper nulla non metus auctor fringilla.
            </BasicParagraph>
            <BasicParagraph>
                Cras mattis consectetur purus sit amet fermentum. Vivamus sagittis lacus vel augue
                laoreet rutrum faucibus dolor auctor. Maecenas sed diam eget risus varius blandit sit amet non magna.
            </BasicParagraph>

            <BasicLabel stylized>Inline elements</BasicLabel>
            <BasicParagraph>
                Text with <b>bold</b>, <i>italic</i>, <code>inline code</code>,
                a <a href="#">link</a> and an icon <BasicIcon icon="mdi:heart"/> inside.
            </BasicParagraph>

            <BasicLabel stylized>Long word</BasicLabel>
            <BasicParagraph>{{ 'Supercalifragilisticexpialidocious'.repeat(6) }}</BasicParagraph>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
export default {
    name: "ComponentDocsBasicParagraph",
    data() {
        return {
            code: {
                basic: '<BasicParagraph>\n  A plain paragraph of text.\n</BasicParagraph>',
            },
        }
    },
}
</script>
