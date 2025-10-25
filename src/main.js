import './assets/main.css'

import { createApp } from 'vue'
import App from './App.vue'
// import { VueFire, VueFireAuth } from 'vuefire'
// the file we created above with `database`, `firestore` and other exports
// import { firebaseApp } from './firebase.js'
// import { db } from './firebase.js'
// const { firebaseApp } = db;

const app = createApp(App)
// app.use(VueFire, {
//   // imported above but could also just be created here
//   modules: [
//     // we will see other modules later on
//     // db,
//     firebaseApp,
//     VueFireAuth(),
//   ],
// })
app.mount('#app')
