// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer/themes/github')
const darkCodeTheme = require('prism-react-renderer/themes/dracula')

function reactJsxRuntimeCompatPlugin() {
  return {
    name: 'react-jsx-runtime-compat',
    configureWebpack() {
      return {
        module: {
          rules: [
            {
              test: /\.m?js$/,
              resolve: {
                fullySpecified: false,
              },
            },
          ],
        },
      }
    },
  }
}

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Downshift',
  tagline:
    'Primitives to build simple, flexible, WAI-ARIA compliant React autocomplete, combobox or select dropdown components.',
  url: 'https://downshift-js.com',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'img/downshift.ico',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'downshift-js', // Usually your GitHub org/user name.
  projectName: 'downshift-docs', // Usually your repo name.

  // Even if you don't use internationalization, you can use this field to set useful
  // metadata like html lang. For example, if your site is Chinese, you may want
  // to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          routeBasePath: '/', // Serve the docs at the site's root
          sidebarPath: require.resolve('./sidebars.js'),
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/downshift-js/downshift-docs/tree/master/',
        },
        blog: false,
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
      }),
    ],
  ],
  themes: ['@docusaurus/theme-live-codeblock'],
  plugins: ['my-loaders', reactJsxRuntimeCompatPlugin],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Show the result of a live code block above its editor.
      liveCodeBlock: {
        playgroundPosition: 'top',
      },
      navbar: {
        title: 'Downshift',
        logo: {
          alt: 'Downshift Logo',
          src: 'img/downshift.svg',
        },
        items: [
          {
            href: 'https://github.com/downshift-js/downshift',
            label: 'GitHub',
            position: 'right',
          },
          {
            href: 'https://www.npmjs.com/package/downshift',
            label: 'npm',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Links',
            items: [
              {
                label: 'GitHub',
                href: 'https://github.com/downshift-js/downshift',
              },
              {
                label: 'npm',
                href: 'https://www.npmjs.com/package/downshift',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Downshift. Built with Docusaurus.`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
      },
    }),
}

module.exports = config
