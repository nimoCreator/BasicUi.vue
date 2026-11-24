<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:form-textbox" label="BasicInput">
            <BasicCompare sizes="1fr 1fr">
                <BasicInput v-model="values.basic" label="Name" placeholder="Type something"/>
                <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>
                A labelled input with an icon picked from its type. Works with <code>v-model</code>.
                Pass <code>icon=""</code> to hide the icon, or any icon string to override it.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:format-list-bulleted-type" label="Types">
            <BasicCompare v-for="t in types" :key="t" sizes="1fr 1fr">
                <BasicInput v-model="values[t]" :type="t" :label="t" :placeholder="t"/>
                <BasicPre syntax="vue">{{ `<BasicInput v-model="value" type="${t}" label="${t}"/>` }}</BasicPre>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="mdi:tune-variant" label="Options">
            <BasicLabel stylized>Custom icon</BasicLabel>
            <BasicCompare sizes="1fr 1fr">
                <BasicInput v-model="values.custom" icon="mdi:account" placeholder="Username"/>
                <BasicPre syntax="vue">{{ code.custom }}</BasicPre>
            </BasicCompare>

            <BasicLabel stylized>No icon</BasicLabel>
            <BasicCompare sizes="1fr 1fr">
                <BasicInput v-model="values.noIcon" icon="" placeholder="Plain"/>
                <BasicPre syntax="vue">{{ code.noIcon }}</BasicPre>
            </BasicCompare>

            <BasicLabel stylized>Disabled</BasicLabel>
            <BasicCompare sizes="1fr 1fr">
                <BasicInput model-value="Can't touch this" disabled/>
                <BasicPre syntax="vue">{{ code.disabled }}</BasicPre>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="mdi:flask" label="Tester">
            <BasicInput v-model="values.tester" label="Live value"/>
            <BasicPre>{{ JSON.stringify(values.tester) }}</BasicPre>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
const types = ['text', 'password', 'email', 'number', 'search', 'url', 'tel', 'date', 'time', 'color', 'range', 'textarea']

export default {
    name: "ComponentDocsBasicInput",
    data() {
        return {
            types,
            values: Object.fromEntries(
                [...types, 'basic', 'custom', 'noIcon', 'tester'].map((k) => [k, ''])
            ) as Record<string, string>,
            code: {
                basic: '<BasicInput v-model="name" label="Name" placeholder="Type something"/>',
                custom: '<BasicInput v-model="user" icon="mdi:account" placeholder="Username"/>',
                noIcon: '<BasicInput v-model="value" icon="" placeholder="Plain"/>',
                disabled: '<BasicInput model-value="Can\'t touch this" disabled/>',
            },
        }
    },
}
</script>
