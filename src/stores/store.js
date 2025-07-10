import { defineStore } from "pinia"
import { ref } from 'vue';

export const useSidebarStore = defineStore('sideBar', {
  state: () => ({
    sideBarOpen: false,
    darkMode: false,
    test: false,

  }),
  //persist:true, //persiste el state ante relaods, se guarda en el localstorage
  actions: {
    toggleSidebar() {
      this.sideBarOpen = !this.sideBarOpen;
    },
    testAction() {
      this.test = !this.test;
    }
  }
})

export const useDarkModeStore = defineStore('darkMode', {

  state: () => ({
    darkMode: false,
  }),
  persist: true, //persiste del pinia plugin persist state
  actions: {
    toggleDarkMode() {
      this.darkMode = !this.darkMode;
      this.applyDarkMode(); // Aplica los cambios
    },
    applyDarkMode() {
      if (this.darkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },
  }
})