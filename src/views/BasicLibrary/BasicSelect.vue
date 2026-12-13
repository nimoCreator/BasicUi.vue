<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="ms:arrow_drop_down_circle" label="BasicSelect">
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicSelect v-model="city" label="Miasto" icon="ms:location_city" :options="cities" placeholder="Wybierz miasto" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>
                Looks like <code>BasicInput</code>. Options are strings or <code>{ label, value, disabled }</code>, flat or in groups.
                Arrows, Home/End, Enter, Space and Esc work; the list closes on Tab and on clicking outside.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:tune-variant" label="Options">
            <BasicLabel styling="heading">Groups + {label, value}</BasicLabel>
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicSelect v-model="subject" label="Przedmiot" :options="subjects" placeholder="Wybierz…" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.groups }}</BasicPre>
            </BasicCompare>

            <BasicLabel styling="heading">custom (type your own value, filters the list)</BasicLabel>
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicSelect v-model="tag" label="Tag" icon="ms:sell" :options="['vue', 'typescript', 'css', 'php']" custom class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.custom }}</BasicPre>
            </BasicCompare>

            <BasicLabel styling="heading">styling="inline"</BasicLabel>
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicParagraph class="breathingSpace">
                    Pokaż wydatki z <BasicSelect v-model="range" styling="inline" :options="['tego tygodnia', 'tego miesiąca', 'całego roku']"/>.
                </BasicParagraph>
                <BasicPre syntax="vue">{{ code.inline }}</BasicPre>
            </BasicCompare>

            <BasicLabel styling="heading">Error / disabled</BasicLabel>
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <BasicVerticalFlex gap="unit-m" class="breathingSpace">
                    <BasicSelect label="Z błędem" :options="cities" error="Wybierz miasto"/>
                    <BasicSelect label="Wyłączony" :options="cities" model-value="Gliwice" disabled/>
                </BasicVerticalFlex>
                <BasicPre syntax="vue">{{ code.states }}</BasicPre>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="mdi:flask" label="Tester">
            <BasicPre>{{ JSON.stringify({ city, subject, tag, range }) }}</BasicPre>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import type { BasicSelectOptions } from '@nimo/basic-ui'

const subjects: BasicSelectOptions = [
    { label: 'Ścisłe', options: [{ label: 'Matematyka', value: 'math' }, { label: 'Fizyka', value: 'physics' }] },
    { label: 'Inne', options: [{ label: 'Informatyka', value: 'cs' }, { label: 'Chemia (brak miejsc)', value: 'chem', disabled: true }] },
]

export default defineComponent({
    name: 'ComponentDocsBasicSelect',
    data() {
        return {
            cities: ['Gliwice', 'Katowice', 'Kraków', 'Wrocław', 'Warszawa'],
            subjects,
            city: '',
            subject: 'math',
            tag: 'vue',
            range: 'tego miesiąca',
            code: {
                basic: `<BasicSelect v-model="city" label="Miasto" icon="ms:location_city"
    :options="['Gliwice', 'Katowice', 'Kraków']" placeholder="Wybierz miasto"/>`,
                groups: `<BasicSelect v-model="subject" label="Przedmiot" :options="[
    { label: 'Ścisłe', options: [{ label: 'Matematyka', value: 'math' }, ...] },
    { label: 'Inne', options: [{ label: 'Chemia', value: 'chem', disabled: true }] },
]"/>`,
                custom: '<BasicSelect v-model="tag" label="Tag" :options="tags" custom/>',
                inline: 'Pokaż wydatki z <BasicSelect v-model="range" styling="inline" :options="ranges"/>.',
                states: `<BasicSelect label="Z błędem" :options="cities" error="Wybierz miasto"/>
<BasicSelect label="Wyłączony" :options="cities" model-value="Gliwice" disabled/>`,
            },
        }
    },
})
</script>
