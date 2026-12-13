<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:account-circle" label="BasicAvatar">
            <BasicCompare sizes="auto 1fr">
                <BasicAvatar name="Sebastian Legierski"/>
                <BasicPre syntax="vue">{{ code.initials }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>
                Shows a user's picture. Falls back to: <code>image</code> → <code>icon</code> →
                initials from <code>name</code> → the default <code>mdi:account</code> icon.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:swap-horizontal" label="Fallbacks">
            <BasicLabel stylized>Image</BasicLabel>
            <BasicCompare sizes="auto 1fr">
                <BasicAvatar :image="anonimus" name="anoNIMus"/>
                <BasicPre syntax="vue">{{ code.image }}</BasicPre>
            </BasicCompare>

            <BasicLabel stylized>Icon</BasicLabel>
            <BasicCompare sizes="auto 1fr">
                <BasicAvatar icon="mdi:robot" name="Bot"/>
                <BasicPre syntax="vue">{{ code.icon }}</BasicPre>
            </BasicCompare>

            <BasicLabel stylized>Initials</BasicLabel>
            <BasicCompare sizes="auto 1fr">
                <BasicAvatar name="Ada Lovelace"/>
                <BasicPre syntax="vue">{{ code.initials2 }}</BasicPre>
            </BasicCompare>

            <BasicLabel stylized>Nothing</BasicLabel>
            <BasicCompare sizes="auto 1fr">
                <BasicAvatar/>
                <BasicPre syntax="vue">{{ code.empty }}</BasicPre>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="ms:notifications" label="Frame and notifications">
            <BasicCompare sizes="auto 1fr">
                <span class="breathingSpace"><BasicAvatar name="Ada Lovelace" frame/></span>
                <BasicPre syntax="vue">{{ code.frame }}</BasicPre>
            </BasicCompare>
            <BasicCompare sizes="auto 1fr">
                <span class="breathingSpace"><BasicAvatar name="Ada Lovelace" notification/></span>
                <BasicPre syntax="vue">{{ code.dot }}</BasicPre>
            </BasicCompare>
            <BasicCompare sizes="auto 1fr">
                <span class="breathingSpace"><BasicAvatar name="Ada Lovelace" :notification-count="3"/></span>
                <BasicPre syntax="vue">{{ code.count }}</BasicPre>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="mdi:resize" label="Sizes">
            <BasicCompare v-for="s in sizes" :key="s" sizes="auto 1fr">
                <BasicAvatar name="Ada Lovelace" :size="s"/>
                <BasicPre syntax="vue">{{ `<BasicAvatar name="Ada Lovelace" size="${s}"/>` }}</BasicPre>
            </BasicCompare>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">

import anonimus from '@/assets/img/anoNIMus.png'

export default {
    name: "ComponentDocsBasicAvatar",
    data() {
        return {
            anonimus,
            sizes: ['unit-l', 'unit-xl', 'unit-xxl'],
            code: {
                initials: '<BasicAvatar name="Sebastian Legierski"/>',
                image: '<BasicAvatar :image="anonimus" name="anoNIMus"/>',
                icon: '<BasicAvatar icon="mdi:robot" name="Bot"/>',
                initials2: '<BasicAvatar name="Ada Lovelace"/>',
                empty: '<BasicAvatar/>',
                frame: '<BasicAvatar name="Ada Lovelace" frame/>',
                dot: '<BasicAvatar name="Ada Lovelace" notification/>',
                count: '<BasicAvatar name="Ada Lovelace" :notification-count="3"/>',
            },
        }
    },
}
</script>
