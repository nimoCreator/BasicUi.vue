<template>
  <BasicSiteLayout>
    <BasicNavbar :logo="{ icon: 'mdi:hexagon-multiple-outline', text: 'BasicUI' }">
      <template #default="{ extended }">
        <NavbarContent :extended="extended" />
      </template>
      <template #footer="{ extended }">
        <BasicColorSchemeSwitch v-if="extended" />
      </template>
    </BasicNavbar>
    <BasicMain>
      <RouterView />
    </BasicMain>
  </BasicSiteLayout>
</template>

<script lang="ts">
import NavbarContent from "./components/NavBarContent.vue";

export default {
  name: "App",
  components: { NavbarContent },
  data() {
    return {};
  },
};
</script>

<style></style>
