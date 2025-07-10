<template>
  <div class="leading-normal tracking-normal  " id="main-body">
    <sideNavbar />
    <div class="flex flex-wrap h-screen">
      <div class="w-full " id="main-content">
        <div class="min-h-screen flex flex-col p-6 md:ml-64 mt-16  md:mt-28 bg-white dark:bg-gray-800">
          <Breadcrumb />
          <router-view v-slot="{ Component }">
            <transition name="slide-up" mode="out-in">
              <component :is="Component" />
            </transition>
          </router-view>
          <Footer />
        </div>
      </div>
    </div>
  </div>
</template>


<script>
import { mapActions } from 'pinia';
import { useDarkModeStore } from '@/stores/store';
//import Sidebar from '@/components/Sidebar.vue';
import Footer from '@/components/Footer.vue';
import SideNavbar from '@/components/sideNavbar.vue';
import Breadcrumb from '@/components/Breadcrumb.vue';

export default {
  name: "App",
  components: {
    //Sidebar,
    Footer,
    SideNavbar,
    Breadcrumb
  },
  methods: {
    ...mapActions(useDarkModeStore, ['applyDarkMode']),
  },
  mounted() {
    this.applyDarkMode();
  }
};
</script>

<style>
.slide-up-enter-active,
.slide-up-leave-active {
  transition: all 0.3s ease;
}

.slide-up-enter-from {
  opacity: 0;
  transform: translateY(100px);
}

.slide-up-enter-to {
  opacity: 1;
  transform: translateY(0);
}

.slide-up-leave-from {
  opacity: 1;
  transform: translateY(0);
}

.slide-up-leave-to {
  opacity: 0;
  transform: translateY(100px);
}
</style>