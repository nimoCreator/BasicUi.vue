<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="ms:linear_scale" label="BasicSlider">
            <BasicCompare sizes="minmax(16rem, 1fr) minmax(0, 1fr)">
                <BasicSlider v-model="saved" :max="20000" :step="500" unit="zł" value-label="Odłożone:" target-label="Cel:" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>
                A range input with the value and the target under it, like the savings goals in ProgressToDo. Numbers are formatted the Polish way;
                pass <code>formatter</code> for anything else.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:tune-variant" label="Options">
            <BasicCompare sizes="minmax(16rem, 1fr) minmax(0, 1fr)">
                <BasicSlider v-model="volume" label="Głośność" unit="%" :marks="[{ value: 0 }, { value: 50 }, { value: 100 }]" target-label="" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.marks }}</BasicPre>
            </BasicCompare>
            <BasicCompare sizes="minmax(16rem, 1fr) minmax(0, 1fr)">
                <BasicSlider :model-value="30" label="Wyłączony" disabled class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.disabled }}</BasicPre>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="mdi:flask" label="Tester">
            <BasicPre>{{ JSON.stringify({ saved, volume }) }}</BasicPre>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
    name: 'ComponentDocsBasicSlider',
    data() {
        return {
            saved: 6500,
            volume: 40,
            code: {
                basic: '<BasicSlider v-model="saved" :max="20000" :step="500" unit="zł" value-label="Odłożone:" target-label="Cel:"/>',
                marks: '<BasicSlider v-model="volume" label="Głośność" unit="%" :marks="[{ value: 0 }, { value: 50 }, { value: 100 }]" target-label=""/>',
                disabled: '<BasicSlider :model-value="30" label="Wyłączony" disabled/>',
            },
        }
    },
})
</script>
