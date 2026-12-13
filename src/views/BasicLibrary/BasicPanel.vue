<template>
    <BasicVerticalFlex gap="unit-m">
        <BasicPanel icon="mdi:heart">
            Inner Text
        </BasicPanel>
        <BasicPanel icon="mdi:heart">
        </BasicPanel>

        <BasicPanel label="Label" icon="mdi:heart">
            Inner Text
        </BasicPanel>
        <BasicPanel label="Label" icon="mdi:heart">
        </BasicPanel>
        <BasicPanel label="Label">
        </BasicPanel>
        <BasicPanel label="Label">
            Inner Text
        </BasicPanel>
        <BasicPanel>
            Inner Text
        </BasicPanel>
        <BasicPanel/>

        <BasicPanel icon="ms:palette" label="tint" tint="danger" collapsable>
            <BasicParagraph>
                <code>tint</code> colours the border and underlines the title, like categories in ProgressToDo.
                It takes a tone (<code>accent</code>, <code>success</code>, <code>warning</code>, <code>danger</code>) or any palette colour (<code>lime</code>, <code>--purple</code>, <code>#f80</code>).
            </BasicParagraph>
            <BasicPre syntax="vue">{{ '<BasicPanel icon="ms:palette" label="tint" tint="danger" collapsable>...</BasicPanel>' }}</BasicPre>
        </BasicPanel>
        <BasicPanel icon="ms:eco" label="tint=&quot;lime&quot;" tint="lime">
            Inner Text
        </BasicPanel>
    </BasicVerticalFlex>
</template>