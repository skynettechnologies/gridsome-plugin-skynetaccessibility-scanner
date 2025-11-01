// src/index.js
module.exports = (api, options) => {
  api.createPages(({ createPage }) => {
    createPage({
      path: '/gridsome-plugin-skynetaccessibility-scanner',
      component: './node_modules/gridsome-plugin-skynetaccessibility-scanner/src/Admin.vue'
    })
  })
}