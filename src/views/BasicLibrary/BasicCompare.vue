<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:compare-horizontal" label="BasicCompare">
            <BasicCompare sizes="var(--unit-xxl) 1fr">
                <BasicIcon icon="mdi:heart" iconSize="unit-xl" class="breathingSpace"/>
                <BasicPre syntax="vue" styling="simplified">{{ code.basic }}</BasicPre>
            </BasicCompare>
            <BasicParagraph>
                Ustawia dzieci obok siebie (albo jedno pod drugim). <code>sizes</code> to lista ścieżek gridu,
                dostępna w CSS jako <code>--basicCompareSizes</code>; kierunek dodaje
                <code>basicCompareHorizontal</code> / <code>basicCompareVertical</code>.
            </BasicParagraph>
        </BasicPanel>

        <BasicPanel icon="mdi:arrow-split-vertical" label="resizable">
            <BasicCompare sizes="1fr 1fr" resizable align="center" @resize="lastSizes = $event">
                <BasicButton label="Zapisz" icon="ms:save" class="breathingSpace"/>
                <BasicButton label="Anuluj" styling="secondary" class="breathingSpace"/>
            </BasicCompare>
            <BasicParagraph>
                Przeciągnij pionową kreskę (albo złap ją Tabem i użyj strzałek, Shift = większy krok).
                Podwójne kliknięcie wraca do <code>sizes</code>. <code>align="center"</code> centruje dzieci w ich obszarze.
                Domyślnie <code>min-size="content"</code>: obszar nie zrobi się mniejszy niż przycisk czy ikona w środku.
            </BasicParagraph>
            <BasicLabel v-if="lastSizes.length">@resize: {{ lastSizes.map(Math.round).join(' px, ') }} px</BasicLabel>
            <BasicPre syntax="vue">{{ code.resizable }}</BasicPre>

            <BasicLabel stylized>min-size="unit-xl", trzy obszary</BasicLabel>
            <BasicCompare sizes="1fr 1fr 1fr" resizable min-size="unit-xl" align="center">
                <BasicIcon icon="ms:home" iconSize="unit-xl" class="breathingSpace"/>
                <BasicLabel styling="badge" tone="accent" class="breathingSpace">Bardzo długa etykieta</BasicLabel>
                <BasicButton icon="ms:settings" label="Ustawienia" class="breathingSpace"/>
            </BasicCompare>
            <BasicParagraph>
                Z długością zamiast <code>content</code> obszar może być węższy niż jego zawartość, więc widać, co robi overflow.
            </BasicParagraph>

            <BasicLabel stylized>direction="vertical"</BasicLabel>
            <BasicCompare direction="vertical" sizes="6rem 6rem" resizable align="center">
                <BasicButton label="Góra" class="breathingSpace"/>
                <BasicButton label="Dół" styling="secondary" class="breathingSpace"/>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="mdi:resize" label="Tester małej przestrzeni">
            <BasicParagraph>
                Każdy obszar ma w środku pudełko, które można zmniejszać za prawy dolny róg.
                Element, który wychodzi poza siebie, dostaje czerwoną przerywaną ramkę, a licznik pokazuje, ile ich jest.
                „widoczne / przycięte” przełącza, czy pudełko obcina to, co wystaje.
            </BasicParagraph>
            <BasicCompare sizes="1fr 1fr 1fr" resizable min-size="0">
                <ResizeTester>
                    <BasicButton label="Zapisz zmiany" icon="ms:save"/>
                    <BasicButton label="Bardzo długi przycisk z tekstem" styling="secondary"/>
                    <BasicButton label="Ustawienia" icon="ms:settings" icon-only styling="ghost"/>
                    <BasicButton label="Usuń" icon="ms:delete" styling="danger" size="sm"/>
                </ResizeTester>
                <ResizeTester>
                    <BasicLabel icon="ms:info" label="Zwykła etykieta z ikoną i dłuższym tekstem"/>
                    <BasicLabel stylized label="Nagłówek sekcji formularza"/>
                    <BasicLabel styling="badge" tone="success" label="Opublikowany artykuł"/>
                    <BasicLabel styling="badge" label="Szkic"/>
                </ResizeTester>
                <ResizeTester>
                    <BasicIcon icon="ms:favorite" iconSize="unit-xl"/>
                    <BasicIcon icon="mdi:account" iconSize="unit-xxl" bgColor="accent" shape="circle"/>
                    <BasicAvatar name="Jan Kowalski"/>
                    <BasicInput label="E-mail" icon="ms:mail" placeholder="ty@przyklad.pl"/>
                </ResizeTester>
            </BasicCompare>
        </BasicPanel>

        <BasicPanel icon="mdi:note" label="Examples">
            <BasicLabel stylized>horizontal, sizes="1fr 1fr"</BasicLabel>
            <BasicCompare sizes="1fr 1fr">
                <div class="compareDemoBox">A</div>
                <div class="compareDemoBox">B</div>
            </BasicCompare>

            <BasicLabel stylized>horizontal, sizes="1fr 2fr 1fr"</BasicLabel>
            <BasicCompare sizes="1fr 2fr 1fr">
                <div class="compareDemoBox">A</div>
                <div class="compareDemoBox">B</div>
                <div class="compareDemoBox">C</div>
            </BasicCompare>

            <BasicLabel stylized>vertical</BasicLabel>
            <BasicCompare direction="vertical">
                <div class="compareDemoBox">A</div>
                <div class="compareDemoBox">B</div>
            </BasicCompare>

            <BasicLabel stylized>vertical, sizes="1fr auto"</BasicLabel>
            <BasicCompare direction="vertical" sizes="1fr auto">
                <div class="compareDemoBox">A</div>
                <div class="compareDemoBox">B</div>
            </BasicCompare>

            <BasicPre syntax="vue">{{ code.examples }}</BasicPre>
        </BasicPanel>
        <BasicPanel icon="ms:star" label="highlight">
            <BasicCompare sizes="1fr 1fr 1fr" :highlight="2">
                <div class="breathingSpace">Darmowy<br><b>0 zł</b></div>
                <div class="breathingSpace">Pro<br><b>29 zł</b></div>
                <div class="breathingSpace">Zespół<br><b>99 zł</b></div>
            </BasicCompare>
            <BasicPre syntax="vue">{{ '<BasicCompare sizes="1fr 1fr 1fr" :highlight="2">...</BasicCompare>' }}</BasicPre>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import ResizeTester from '../../components/ResizeTester.vue'

export default defineComponent({
    name: "ComponentDocsBasicCompare",
    components: { ResizeTester },
    data() {
        return {
            lastSizes: [] as number[],
            code: {
                basic: '<BasicCompare sizes="auto 1fr">\n  <BasicIcon icon="mdi:heart"/>\n  <BasicPre syntax="vue">...</BasicPre>\n</BasicCompare>',
                resizable: '<BasicCompare sizes="1fr 1fr" resizable align="center" @resize="onResize">\n  <BasicButton label="Zapisz"/>\n  <BasicButton label="Anuluj"/>\n</BasicCompare>\n\n<!-- obszar może być mniejszy niż zawartość -->\n<BasicCompare resizable min-size="unit-xl">...</BasicCompare>',
                examples: '<BasicCompare sizes="1fr 2fr 1fr">...</BasicCompare>\n<BasicCompare direction="vertical" sizes="1fr auto">...</BasicCompare>',
            },
        }
    },
})
</script>

<style scoped>
.compareDemoBox {
    padding: var(--unit-m);
    border: 1px dashed var(--panelBorder);
    text-align: center;
}
</style>
