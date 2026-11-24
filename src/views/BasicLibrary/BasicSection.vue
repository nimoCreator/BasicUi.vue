<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:format-section" label="BasicSection">
            <BasicCompare sizes="1fr 1fr">
                <BasicSection label="Section">
                    <BasicParagraph>Section content</BasicParagraph>
                </BasicSection>
                <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>
                Groups content under an optional label. Used by the navbar to group links.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:note" label="Examples">
            <BasicLabel stylized>With icon</BasicLabel>
            <BasicCompare sizes="1fr 1fr">
                <BasicSection label="Settings" icon="mdi:cog">
                    <BasicParagraph>Content</BasicParagraph>
                </BasicSection>
                <BasicPre syntax="vue">{{ code.icon }}</BasicPre>
            </BasicCompare>

            <BasicLabel stylized>Label slot</BasicLabel>
            <BasicCompare sizes="1fr 1fr">
                <BasicSection>
                    <template #label>Custom <i>label</i></template>
                    <BasicParagraph>Content</BasicParagraph>
                </BasicSection>
                <BasicPre syntax="vue">{{ code.slot }}</BasicPre>
            </BasicCompare>

            <BasicLabel stylized>Without label</BasicLabel>
            <BasicCompare sizes="1fr 1fr">
                <BasicSection>
                    <BasicParagraph>Content only</BasicParagraph>
                </BasicSection>
                <BasicPre syntax="vue">{{ code.noLabel }}</BasicPre>
            </BasicCompare>

            <BasicLabel stylized>With navlinks</BasicLabel>
            <BasicCompare sizes="1fr 1fr">
                <BasicSection label="Main">
                    <BasicNavlink to="/" icon="mdi:home" label="Home"/>
                    <BasicNavlink to="/sitemap" icon="mdi:sitemap" label="Site Map"/>
                </BasicSection>
                <BasicPre syntax="vue">{{ code.navlinks }}</BasicPre>
            </BasicCompare>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
export default {
    name: "ComponentDocsBasicSection",
    data() {
        return {
            code: {
                basic: '<BasicSection label="Section">\n  <BasicParagraph>Section content</BasicParagraph>\n</BasicSection>',
                icon: '<BasicSection label="Settings" icon="mdi:cog">\n  ...\n</BasicSection>',
                slot: '<BasicSection>\n  <template #label>Custom <i>label</i></template>\n  ...\n</BasicSection>',
                noLabel: '<BasicSection>\n  ...\n</BasicSection>',
                navlinks: '<BasicSection label="Main">\n  <BasicNavlink to="/" icon="mdi:home" label="Home"/>\n  <BasicNavlink to="/sitemap" icon="mdi:sitemap" label="Site Map"/>\n</BasicSection>',
            },
        }
    },
}
</script>
