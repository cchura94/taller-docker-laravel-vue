import { createApp } from 'vue'
// import './style.css'
import App from './App.vue'
import router from './router/index.ts'

import Aura from '@primeuix/themes/aura';
import PrimeVue from 'primevue/config';
import ConfirmationService from 'primevue/confirmationservice';
import ToastService from 'primevue/toastservice';
import { abilitiesPlugin } from '@casl/vue';


import '@/assets/tailwind.css';
import '@/assets/styles.scss';
import ability from './services/ability.ts';

const app = createApp(App);

app.use(abilitiesPlugin, ability, {
    useGlobalProperties: true
  })

app.use(router);

app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            darkModeSelector: '.app-dark'
        }
    }
});
app.use(ToastService);
app.use(ConfirmationService);

app.mount('#app');
