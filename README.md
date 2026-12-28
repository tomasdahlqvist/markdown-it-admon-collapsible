# markdown-it-admon-collapsible

> **Note:** This package is a fork of [markdown-it-admon](https://github.com/commenthol/markdown-it-admon) with added support for collapsible blocks (???), inspired by Material for MkDocs.
> Plugin for creating admonitions for [markdown-it](https://github.com/markdown-it/markdown-it) markdown parser.

With this plugin you can have collapsible admonitions:

- Admonition blocks: Use !!! to create styled info/warning/note blocks
- Collapsible blocks: Use ??? to create blocks with a toggle, collapsed or expanded
- ???+ starts the block expanded
- All admonition and collapsible types from Material for MkDocs are supported
- Toggle button and styles included

Examples:

```markdown
!!! note
    This is an admonition

??? warning "Collapsible Warning"
    This block can be expanded/collapsed

???+ info "Expanded Info"
    This block starts expanded
```

Markdown syntax is inspired by [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/reference/admonitions/) and supports both admonition blocks (!!!) and collapsible blocks (???).

[rST][] suggests the following "types": `attention`, `caution`, `danger`, `error`, `hint`, `important`, `note`, `tip`, and `warning`; however, you’re free to use whatever you want.

A styles file does support the following admonition types: Credits go to [vscode-markdown-extended][].

```text
'note',
'summary', 'abstract', 'tldr',
'info', 'todo',
'tip', 'hint',
'success', 'check', 'done',
'question', 'help', 'faq',
'warning', 'attention', 'caution',
'failure', 'fail', 'missing',
'danger', 'error', 'bug',
'example', 'snippet',
'quote', 'cite'
```

![Admonition types](./docs/admonition-types.png)

## Installation

Install the plugin and its peer dependency, markdown-it. Node.js 20.9.0 or later
and markdown-it 14 are supported. Use markdown-it 14.4.0 or later within version
14 to include security fixes:

```bash
npm install markdown-it@^14.4.0 markdown-it-admon-collapsible
```

The plugin generates HTML but does not automatically load its styles. Include
`node_modules/markdown-it-admon-collapsible/styles/admonition.css` in your page
or import it using your application's bundler.

The package also provides browser bundles at
`dist/markdown-it-admon-collapsible.js` and
`dist/markdown-it-admon-collapsible.min.js`. Load markdown-it first, then a
bundle; the plugin is available as `window.markdownitAdmonCollapsible`.

## API

```js
const md = require('markdown-it')()
  .use(require('markdown-it-admon-collapsible'))

console.log(md.render('!!! note\n    Hello!'))
```

Plugin Options

- `render`: (optional) Custom render function.
- `validate`: (optional) Custom validation function. If provided, this function will be used to validate the parameters for admonitions.

### Example usage

```js
const md = require('markdown-it')();
const admonitionPlugin = require('markdown-it-admon-collapsible');

md.use(admonitionPlugin, {
  validate: function(params) {
    // Custom validation logic
    return params.startsWith('note');
  }
});
```

## Releasing

The [publish workflow](https://github.com/tomasdahlqvist/markdown-it-admon-collapsible/blob/main/.github/workflows/publish.yml) publishes to npm using
trusted publishing when a version tag is pushed. For a release, update the
changelog, commit the changes, and run:

```bash
npm version patch
git push origin main --follow-tags
```

Use `npm version minor` or `npm version major` instead when appropriate. The
workflow checks that the tag matches the package version, runs the tests, and
builds and tests the browser bundles before publishing. Ensure the trusted
publisher on npm is configured for this repository and workflow. For a local package
preview, run `npm run build` before `npm pack --dry-run`.

## License

[MIT](./LICENSE)

## References

- [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/reference/admonitions/)
- [vscode-markdown-extended][vscode-markdown-extended]
- [rST][]

[rST]: https://www.docutils.org/docs/ref/rst/directives.html#specific-admonitions
[vscode-markdown-extended]: https://github.com/qjebbs/vscode-markdown-extended
