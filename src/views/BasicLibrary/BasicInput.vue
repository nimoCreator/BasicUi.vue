<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:form-textbox" label="BasicInput">
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicInput v-model="values.basic" label="Imię" placeholder="Jak masz na imię?" clearable/>
                <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>
                Pill-shaped field with an icon picked from its type. Works with <code>v-model</code>.
                Pass <code>icon=""</code> to hide the icon, or any icon string to override it.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:message-alert-outline" label="Hint, error, required, clearable">
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicInput v-model="values.password" type="password" label="Hasło" hint="Min. 8 znaków" required/>
                <BasicPre syntax="vue">{{ code.hint }}</BasicPre>
            </BasicCompare>
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicInput v-model="values.email" type="email" label="E-mail" :error="emailError" clearable/>
                <BasicPre syntax="vue">{{ code.error }}</BasicPre>
            </BasicCompare>
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicInput v-model="values.message" type="textarea" label="Wiadomość" placeholder="Co mogę dla Ciebie zrobić?"/>
                <BasicPre syntax="vue">{{ code.textarea }}</BasicPre>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="mdi:format-list-bulleted-type" label="Types">
            <BasicCompare v-for="t in types" :key="t" sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicInput v-model="values[t]" :type="t" :label="t" :placeholder="t"/>
                <BasicPre syntax="vue">{{ `<BasicInput v-model="value" type="${t}" label="${t}"/>` }}</BasicPre>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="mdi:tune-variant" label="Options">
            <BasicLabel stylized>Custom icon</BasicLabel>
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicInput v-model="values.custom" icon="ms:person" placeholder="Login"/>
                <BasicPre syntax="vue">{{ code.custom }}</BasicPre>
            </BasicCompare>
            <BasicLabel stylized>No icon</BasicLabel>
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicInput v-model="values.noIcon" icon="" placeholder="Plain"/>
                <BasicPre syntax="vue">{{ code.noIcon }}</BasicPre>
            </BasicCompare>
            <BasicLabel stylized>Disabled</BasicLabel>
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicInput model-value="Can't touch this" disabled/>
                <BasicPre syntax="vue">{{ code.disabled }}</BasicPre>
            </BasicCompare>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
import type { BasicInputType } from '@nimo/basic-ui'

const types: BasicInputType[] = ['text', 'number', 'search', 'url', 'tel', 'date', 'time', 'color', 'range']

export default {
    name: "ComponentDocsBasicInput",
    data() {
        return {
            types,
            values: Object.fromEntries(
                [...types, 'basic', 'password', 'email', 'message', 'custom', 'noIcon'].map((k) => [k, ''])
            ) as Record<string, string>,
            code: {
                basic: '<BasicInput v-model="name" label="Imię" placeholder="Jak masz na imię?" clearable/>',
                hint: '<BasicInput v-model="password" type="password" label="Hasło" hint="Min. 8 znaków" required/>',
                error: '<BasicInput v-model="email" type="email" label="E-mail" :error="emailError" clearable/>',
                textarea: '<BasicInput v-model="message" type="textarea" label="Wiadomość"/>',
                custom: '<BasicInput v-model="user" icon="ms:person" placeholder="Login"/>',
                noIcon: '<BasicInput v-model="value" icon="" placeholder="Plain"/>',
                disabled: '<BasicInput model-value="Can\'t touch this" disabled/>',
            },
        }
    },
    computed: {
        emailError(): string | undefined {
            const v = this.values.email
            if (!v) return undefined
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? undefined : 'To nie wygląda na adres e-mail'
        },
    },
}
</script>
