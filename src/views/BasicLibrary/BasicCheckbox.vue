<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="ms:check_box" label="BasicCheckbox">
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicCheckbox v-model="terms" label="Akceptuję regulamin" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>Plain checkbox for forms, <code>v-model</code> is a boolean.</BasicParagraph>
        </BasicPanel>
        <BasicPanel icon="ms:checklist" label="Select all (indeterminate)">
            <BasicCheckbox :model-value="allChecked" :indeterminate="someChecked" label="Zaznacz wszystko" @update:model-value="setAll"/>
            <BasicVerticalFlex gap="unit-s" style="padding-left: var(--unit-xl)">
                <BasicCheckbox v-for="(item, i) in items" :key="item.label" v-model="items[i].checked" :label="item.label"/>
            </BasicVerticalFlex>
            <BasicPre syntax="vue">{{ code.indeterminate }}</BasicPre>
        </BasicPanel>
        <BasicPanel icon="mdi:tune-variant" label="Disabled">
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicCheckbox disabled label="Wyłączony" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.disabled }}</BasicPre>
            </BasicCompare>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
export default {
    name: "ComponentDocsBasicCheckbox",
    data() {
        return {
            terms: true,
            items: [
                { label: 'Tokeny --bu-*', checked: true },
                { label: 'useTheme()', checked: false },
                { label: 'Typy dla propsów', checked: false },
            ],
            code: {
                basic: '<BasicCheckbox v-model="terms" label="Akceptuję regulamin"/>',
                indeterminate: '<BasicCheckbox :model-value="allChecked" :indeterminate="someChecked" label="Zaznacz wszystko" @update:model-value="setAll"/>',
                disabled: '<BasicCheckbox disabled label="Wyłączony"/>',
            },
        }
    },
    computed: {
        allChecked(): boolean {
            return this.items.every((item) => item.checked)
        },
        someChecked(): boolean {
            return !this.allChecked && this.items.some((item) => item.checked)
        },
    },
    methods: {
        setAll(value: boolean) {
            this.items.forEach((item) => { item.checked = value })
        },
    },
}
</script>
