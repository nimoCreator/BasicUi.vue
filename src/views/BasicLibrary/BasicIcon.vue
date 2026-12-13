<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:heart" label="Example">
            <BasicCompare direction="horizontal" sizes="unit-xxxl 1fr">
                <BasicIcon icon="mdi:heart" class="breathingSpace"/>
                <BasicPre syntax="vue">&lt;BasicIcon icon="mdi:heart"/&gt;</BasicPre>
            </BasicCompare>
        </BasicPanel>
        <BasicPanel icon="mdi:code-tags" label="Syntax">
            <BasicPre syntax="vue">
                &lt;BasicIcon<br>
                    <BasicCompare direction="horizontal" sizes="unit-xxl unit-l 1fr" class="breathingSpace" styling="simplified" style="gap:  var(--unit-s) var(--unit-m)">
                        <span style="text-align: right;">icon</span>    <span style="text-align: center;">=</span><BasicNavlink :to="{ hash: '#icons' }" styling="inline" style="width: max-content;">[icons]</BasicNavlink>
                        <span style="text-align: right;">iconSize</span><span style="text-align: center;">=</span><BasicNavlink :to="{ hash: '#sizing' }" styling="inline" style="width: max-content;">[sizing]</BasicNavlink>
                        <span style="text-align: right;">label</span>   <span style="text-align: center;">=</span><BasicNavlink :to="{ hash: '#labels' }" styling="inline" style="width: max-content;">[labels]</BasicNavlink>
                    </BasicCompare>
                /&gt;
            </BasicPre>
        </BasicPanel>
        <BasicPanel icon="mdi:flask" label="Tester">
            <BasicCompare direction="horizontal" sizes="auto 1fr">
                <BasicIcon :icon="customIcon" :iconSize="customSize" :label="customLabel" class="breathingSpace"/>  
                <BasicPre syntax="vue">
                    &lt;BasicIcon<br>
                        <BasicIndent size="4ch"/>icon="<BasicSelect v-model="customIcon" styling="inline" :options="iconExamplesList" custom/>"<br>
                        <BasicIndent size="4ch"/>iconSize="<BasicSelect v-model="customSize" styling="inline" :options="iconSizesList" custom/>"<br>
                        <BasicIndent size="4ch"/>label="<BasicSelect v-model="customLabel" styling="inline" :options="labelExamplesList" custom/>"<br>
                    /&gt;
                </BasicPre>
            </BasicCompare>
        </BasicPanel>
        <BasicPanel id="sizing" icon="ms:straighten" label="Sizing" collapsable>
            <BasicCompare direction="horizontal" sizes="unit-xxxl 1fr">
                <BasicIcon icon="mdi:heart"/>  
                <BasicPre>&lt;BasicIcon icon="mdi:heart"/&gt;</BasicPre>
            </BasicCompare>
            
            <BasicCompare v-for="s in sizesForRender" :key="s" direction="horizontal" sizes="unit-xxxl 1fr">
                <BasicIcon icon="mdi:heart" :iconSize="s"/>  
                <BasicPre syntax="vue">&lt;BasicIcon icon="mdi:heart" iconSize="{{ s }}"/&gt;</BasicPre>
            </BasicCompare>
        </BasicPanel>
        <BasicPanel id="colors" icon="ms:palette" label="Colors" collapsable>
            <BasicCompare direction="horizontal" sizes="unit-xxl 1fr">
                <BasicIcon icon="mdi:heart" iconSize="unit-xl"/>  
                <BasicPre>&lt;BasicIcon icon="mdi:heart" /&gt;</BasicPre>
            </BasicCompare>

            <BasicCompare v-for="c in colorsForRender" :key="c" direction="horizontal" sizes="unit-xxl 1fr">
                <BasicIcon icon="mdi:heart" iconSize="unit-xl" :iconColor="c"/>
                <BasicPre>&lt;BasicIcon icon="mdi:heart" iconColor="{{ c }}" /&gt;</BasicPre>
            </BasicCompare>
        </BasicPanel>
    </BasicVerticalFlex>
</template>

<script lang="ts">
export default {
    name: "ComponentDocsBasicIcon",
    data() {
        return {
            iconExamplesList: [
                'mdi:heart',
                'mdi:robot',
                'mdi:account',
            ],
            customIcon: 'mdi:heart',
            iconSizesList: [
                { label: 'Basic Units', options: ['unit-xxs', 'unit-xs', 'unit-s', 'unit-m', 'unit-l', 'unit-xl', 'unit-xxl', 'unit-xxxl'] },
                { label: 'pixels', options: ['10px', '40px', '100px'] },
                { label: 'em & rem', options: ['2em', '10em', '2rem', '10rem'] },
            ],
            customSize: 'unit-xl',
            labelExamplesList: [
                'test',
                'cool icon'
            ],
            customLabel: 'icon label',





            sizesForRender: [
                'unit-xxs',
                'unit-xs',
                'unit-s',
                'unit-m',
                'unit-l',
                'unit-xl',
                'unit-xxl',
                'unit-xxxl'
            ],
            colorsForRender: [
                "#00aaff",
                "--red",
                "--orange",
                "--yellow",
                "--lime",
                "--green",
                "--teal",
                "--cyan",
                "--blue",
                "--indigo",
                "--violet",
                "--purple",
                "--pink",
                "--accent",
                "--accentLight",
                "--accentDark",
                "--black",
                "--darkestDark",
                "--darkerDark",
                "--darkDark",
                "--dark",
                "--darkLight",
                "--grayDark",
                "--gray",
                "--grayLight",
                "--lightDark",
                "--light",
                "--lightLight",
                "--white",
                "--pureWhite"
            ]
        }
    }
}
</script>

<style scoped>

</style>