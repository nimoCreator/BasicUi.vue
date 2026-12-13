<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="ms:upload_file" label="BasicFileUpload">
            <BasicCompare sizes="minmax(16rem, 1fr) minmax(0, 1fr)">
                <BasicFileUpload v-model="avatar" label="Zdjęcie profilowe" accept="image/*" :max-size="5 * 1024 * 1024" class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.basic }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>
                Drag a file in or click to pick one. Images get a thumbnail. <code>accept</code>, <code>maxSize</code> (bytes) and
                <code>maxFiles</code> are checked before anything lands in <code>v-model</code>; rejected files are listed under the field and sent in <code>@reject</code>.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:tune-variant" label="Options">
            <BasicLabel styling="heading">multiple + upload with progress</BasicLabel>
            <BasicCompare sizes="minmax(16rem, 1fr) minmax(0, 1fr)">
                <BasicFileUpload
                    v-model="gallery"
                    label="Galeria"
                    accept="image/*,.pdf"
                    multiple
                    :max-files="4"
                    :upload="fakeUpload"
                    class="breathingSpace"
                />
                <BasicPre syntax="vue">{{ code.upload }}</BasicPre>
            </BasicCompare>
            <BasicLabel styling="heading">Disabled</BasicLabel>
            <BasicCompare sizes="minmax(16rem, 1fr) minmax(0, 1fr)">
                <BasicFileUpload disabled class="breathingSpace"/>
                <BasicPre syntax="vue">{{ code.disabled }}</BasicPre>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="mdi:flask" label="Tester">
            <BasicPre>{{ JSON.stringify({ avatar: avatar.map((f) => f.name), gallery: gallery.map((f) => f.name) }) }}</BasicPre>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
    name: 'ComponentDocsBasicFileUpload',
    data() {
        return {
            avatar: [] as File[],
            gallery: [] as File[],
            code: {
                basic: '<BasicFileUpload v-model="avatar" label="Zdjęcie profilowe" accept="image/*" :max-size="5 * 1024 * 1024"/>',
                upload: `<BasicFileUpload v-model="gallery" label="Galeria" accept="image/*,.pdf" multiple :max-files="4" :upload="send"/>

// called for every added file; report progress, resolve when done, throw to show an error
async send(file, onProgress) {
    const data = new FormData()
    data.append('file', file)
    await axios.post('/api/upload', data, { onUploadProgress: (e) => onProgress(e.progress * 100) })
}`,
                disabled: '<BasicFileUpload disabled/>',
            },
        }
    },
    methods: {
        // pretends to send the file; every 4th one fails so the error state is visible
        fakeUpload(file: File, onProgress: (percent: number) => void): Promise<void> {
            return new Promise((resolve, reject) => {
                let percent = 0
                const timer = setInterval(() => {
                    percent += 8 + Math.random() * 14
                    onProgress(percent)
                    if (percent < 100) return
                    clearInterval(timer)
                    if (file.size % 4 === 0) reject(new Error('Serwer nie odpowiada'))
                    else resolve()
                }, 160)
            })
        },
    },
})
</script>
