<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="ms:web_asset" label="BasicModal">
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <span class="breathingSpace"><BasicButton icon="ms:login" label="Otwórz logowanie" @click="login = true"/></span>
                <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>
                Built on the native <code>&lt;dialog&gt;</code>, so focus stays inside and Esc works out of the box. Open and close it with
                <code>v-model:open</code>. Clicking the dimmed background closes it too, page scrolling is locked while it's open.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:tune-variant" label="Options">
            <BasicCompare sizes="minmax(14rem, 1fr) minmax(0, 1fr)">
                <span class="breathingSpace"><BasicButton styling="danger" icon="ms:delete" label="Usuń projekt" @click="confirm = true"/></span>
                <BasicPre syntax="vue">{{ code.confirm }}</BasicPre>
            </BasicCompare>
            <BasicParagraph muted>
                <code>persistent</code>: Esc and the background don't close it (the box gives a little bump instead), only the buttons do.
                <code>size</code> is <code>sm</code>, <code>md</code> or <code>lg</code>. The footer slot gets <code>close</code>.
            </BasicParagraph>
        </BasicPanel>

        <BasicModal v-model:open="login" label="Zaloguj się" icon="ms:login" glow>
            <BasicForm v-model="credentials" submit-label="Zaloguj" submit-icon="ms:arrow_forward" @submit="login = false">
                <BasicInput name="email" type="email" label="E-mail" :rules="[required(), email()]"/>
                <BasicInput name="password" type="password" label="Hasło" :rules="[required()]"/>
                <BasicToggle name="remember" label="Zapamiętaj mnie"/>
            </BasicForm>
        </BasicModal>

        <BasicModal v-model:open="confirm" label="Usunąć projekt?" icon="ms:warning" size="sm" persistent hide-close>
            <BasicParagraph>Projekt <b>Strona korepetycji</b> zniknie razem z zadaniami. Tego nie da się cofnąć.</BasicParagraph>
            <template #footer="{ close }">
                <BasicButton styling="ghost" label="Anuluj" @click="close()"/>
                <BasicButton styling="danger" icon="ms:delete" label="Usuń" @click="close()"/>
            </template>
        </BasicModal>
    </BasicVerticalFlex>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { required, email } from '@nimo/basic-ui'

export default defineComponent({
    name: 'ComponentDocsBasicModal',
    data() {
        return {
            login: false,
            confirm: false,
            credentials: { email: '', password: '', remember: true } as Record<string, unknown>,
            code: {
                basic: `<BasicButton label="Otwórz logowanie" @click="login = true"/>

<BasicModal v-model:open="login" label="Zaloguj się" icon="ms:login" glow>
    <BasicForm v-model="credentials" submit-label="Zaloguj" @submit="signIn">...</BasicForm>
</BasicModal>`,
                confirm: `<BasicModal v-model:open="confirm" label="Usunąć projekt?" size="sm" persistent hide-close>
    <BasicParagraph>Tego nie da się cofnąć.</BasicParagraph>
    <template #footer="{ close }">
        <BasicButton styling="ghost" label="Anuluj" @click="close()"/>
        <BasicButton styling="danger" label="Usuń" @click="remove(); close()"/>
    </template>
</BasicModal>`,
            },
        }
    },
    methods: { required, email },
})
</script>
