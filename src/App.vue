<script setup>
// import HelloWorld from './components/HelloWorld.vue'
import { ref, onMounted, reactive } from 'vue'
import { db } from './firebase'
import { collection, getDocs, addDoc, deleteDoc, doc } from 'firebase/firestore'
import toastr from 'toastr'
import 'toastr/build/toastr.min.css'
import 'toastr/build/toastr.min.js'
const links = ref([])

onMounted(async () => {
  const querySnapshot = await getDocs(collection(db, 'links'))
  links.value = querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
})

const newLink = reactive({
  title: '',
  author: '',
  url: '',
})

async function deleteLink(link) {
  try {
    await deleteDoc(doc(db, 'links', link.id))
    links.value = links.value.filter((doc) => doc.id !== link.id)
    toastr.success('Link remove')
  } catch (error) {
    console.error('error document deleting ')
    toastr.error('error document deleting ')
  }
  // links.value.child(link['.key']).remove()
}
async function addLink(event) {
  event.preventDefault()
  try {
    const insertData = await addDoc(collection(db, 'links'), newLink)
    if (insertData.id) {
      const isData = {
        id: insertData.id,
        title: newLink.title,
        author: newLink.author,
        url: newLink.url,
      }
      newLink.title = ''
      newLink.author = ''
      newLink.url = ''
      links.value.push(isData)
      toastr.success('link added successfully')
    } else {
      toastr.error('error adding link')
    }
  } catch (error) {
    console.error('error document added')
  }
}
</script>

<template>
  <div id="app" class="container w-100 justify-content-center">
    <h1 class="text-center">Vue and Firebase</h1>
    <div class="container d-flex justify-content-center w-100 gap-2 flex-wrap">
      <div class="card">
        <div class="card-header">
          <h3 class="form-label text-black-50">Add A Link</h3>
          <div class="card-body">
            <form @submit.prevent="addLink">
              <div class="form-group mb-3">
                <label for="title" class="form-label text-black-50">Title</label>
                <input
                  type="text"
                  v-model="newLink.title"
                  class="form-control"
                  id="title"
                  placeholder="Title"
                />
              </div>
              <div class="form-group mb-3">
                <label for="author" class="form-label text-black-50">Author</label>
                <input
                  type="text"
                  v-model="newLink.author"
                  class="form-control"
                  placeholder="Author"
                  id="author"
                />
              </div>
              <div class="form-group mb-3">
                <label for="url" class="form-label text-black-50">Url</label>
                <input
                  type="url"
                  v-model="newLink.url"
                  class="form-control"
                  placeholder="Url"
                  id="url"
                />
              </div>
              <div class="form-group mb-3">
                <button type="submit" class="btn btn-success">Add</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <hr />
      <div class="card">
        <div class="card-header">
          <div class="card-title">Links List</div>
          <div class="card-body table-responsive">
            <table class="table table-striped">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>User</th>
                  <th>Delete</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="link in links">
                  <td>
                    <a v-bind:href="link.url" target="_blank">{{ link.title }}</a>
                  </td>
                  <td>{{ link.author }}</td>
                  <td>
                    <button v-on:click="deleteLink(link)" type="button" class="btn btn-danger">
                      <i class="fa fa-trash-can"></i>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
