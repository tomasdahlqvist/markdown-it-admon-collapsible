/* eslint-env mocha */

const assert = require('assert')
const fs = require('fs')
const path = require('path')
const vm = require('vm')
const markdownIt = require('markdown-it')

describe('browser bundles', function () {
  for (const filename of ['markdown-it-admon-collapsible.js', 'markdown-it-admon-collapsible.min.js']) {
    it(`exposes a working plugin from ${filename}`, function () {
      const source = fs.readFileSync(path.join(__dirname, '..', 'dist', filename), 'utf8')
      const context = {}
      vm.runInNewContext(source, context, { filename })
      assert.strictEqual(typeof context.markdownitAdmonCollapsible, 'function')
      const html = markdownIt().use(context.markdownitAdmonCollapsible)
        .render('???+ note\n    Browser content')
      assert.match(html, /<details class="admonition note" open="">/)
      assert.match(html, /<p>Browser content<\/p>/)
      assert.match(html, /<\/details>/)
    })
  }
})
