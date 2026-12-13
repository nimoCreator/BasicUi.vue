<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="ms:assignment" label="BasicForm">
            <BasicForm
                ref="form"
                v-model="account"
                :columns="2"
                :loading="sending"
                submit-label="Załóż konto"
                submit-icon="ms:person_add"
                reset-label="Wyczyść"
                @submit="onSubmit"
            >
                <BasicInput name="name" label="Imię" icon="ms:person" :rules="[required(), minLength(2)]"/>
                <BasicInput name="email" type="email" label="E-mail" :rules="[required(), email()]"/>
                <BasicInput name="password" type="password" label="Hasło" :rules="[required(), minLength(8)]" hint="Min. 8 znaków"/>
                <BasicInput name="repeat" type="password" label="Powtórz hasło" :rules="[required(), sameAs('password', 'Hasła się różnią')]"/>
                <BasicSelect name="plan" label="Plan" icon="ms:workspace_premium" :options="plans" :rules="[required('Wybierz plan')]" placeholder="Wybierz…"/>
                <BasicSlider name="hours" label="Godzin tygodniowo" :max="20" unit="h" target-label="max"/>
                <BasicInput name="about" type="textarea" label="O sobie" :rules="[maxLength(200)]" hint="Opcjonalnie, do 200 znaków"/>
                <BasicCheckbox class="basicFormFull" name="terms" label="Akceptuję regulamin" :rules="[required('Zaznacz, żeby przejść dalej')]"/>
                <template #status>{{ status }}</template>
            </BasicForm>
        </BasicPanel>

        <BasicPanel icon="ms:info" label="How it works">
            <BasicParagraph>
                The form holds one object in <code>v-model</code>. Every field with a <code>name</code> inside it reads and writes that key,
                so you don't need a <code>v-model</code> on each field. <code>rules</code> are plain functions; ready ones are
                <code>required</code>, <code>email</code>, <code>minLength</code>, <code>maxLength</code>, <code>pattern</code> and <code>sameAs</code>.
            </BasicParagraph>
            <BasicParagraph>
                A field is checked when you leave it and again live once it shows an error. <code>@submit</code> fires only when everything is valid,
                otherwise the first wrong field gets focus. Server errors go in with <code>setErrors({ email: '…' })</code>.
            </BasicParagraph>
            <BasicPre syntax="vue">{{ code.form }}</BasicPre>
            <BasicPre syntax="ts">{{ code.script }}</BasicPre>
        </BasicPanel>

        <BasicPanel icon="mdi:flask" label="Tester">
            <BasicPre>{{ JSON.stringify(account, null, 2) }}</BasicPre>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import { required, email, minLength, maxLength, sameAs, type BasicSelectOptions } from '@nimo/basic-ui'

const plans: BasicSelectOptions = [
    { label: 'Darmowy', value: 'free' },
    { label: 'Pro', value: 'pro' },
    { label: 'Zespół (wkrótce)', value: 'team', disabled: true },
]

export default defineComponent({
    name: 'ComponentDocsBasicForm',
    data() {
        return {
            plans,
            sending: false,
            status: 'Pola z * są wymagane',
            account: { name: '', email: '', password: '', repeat: '', plan: '', hours: 4, about: '', terms: false } as Record<string, unknown>,
            code: {
                form: `<BasicForm v-model="account" :columns="2" :loading="sending" submit-label="Załóż konto" @submit="onSubmit">
    <BasicInput name="email" type="email" label="E-mail" :rules="[required(), email()]"/>
    <BasicInput name="password" type="password" label="Hasło" :rules="[required(), minLength(8)]"/>
    <BasicInput name="repeat" type="password" label="Powtórz hasło" :rules="[sameAs('password')]"/>
    <BasicSelect name="plan" label="Plan" :options="plans" :rules="[required()]"/>
    <BasicCheckbox name="terms" label="Akceptuję regulamin" :rules="[required()]"/>
</BasicForm>`,
                script: `import { required, email, minLength, sameAs } from '@nimo/basic-ui'

async onSubmit(values) {
    this.sending = true
    const response = await api.register(values)
    this.sending = false
    if (response.emailTaken) this.$refs.form.setErrors({ email: 'Ten adres jest zajęty' })
}`,
            },
        }
    },
    methods: {
        required, email, minLength, maxLength, sameAs,
        onSubmit(values: Record<string, unknown>) {
            this.sending = true
            this.status = 'Wysyłanie…'
            setTimeout(() => {
                this.sending = false
                if (values.email === 'zajety@example.com') {
                    this.status = 'Serwer odrzucił formularz'
                    ;(this.$refs.form as { setErrors(errors: Record<string, string>): void }).setErrors({ email: 'Ten adres jest zajęty' })
                } else {
                    this.status = 'Konto założone (na niby)'
                }
            }, 900)
        },
    },
})
</script>
