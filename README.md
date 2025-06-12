# AP Wordpress Theme

Hi. I'm a starter theme called AP Theme. This theme is meant to be a 100% boiler-plate theme, so there is basically not a single component ready-to-use. It's just simply setup so that it's really easy to get started and progress swiftly, without having the hassle & frustration of setting up a theme every time a new site is getting built.

## Features

### Gutenberg with love
I'm created for WordPress Block Editor especially in mind. I support theme.json theme configuring that enables a finer-grained controls introduces the first step in managing styles for future WordPress releases. Read more from <a href="https://developer.wordpress.org/block-editor/how-to-guides/themes/theme-json/">Block Editor Handbook</a>.

### Accessibility
I have been developed with accessibility / WCAG 2.1 criteria in mind.

### Tailwind CSS
I integrate with Tailwind CSS. Learn <a href="https://tailwindcss.com/docs">how to use Tailwind CSS</a> by reading the documentation. Note that preflight rules has been customized so that Tailwind would not cleat styles that editor gets from thene.json.

### Timber/Twig
I come with Timber installed & pre-configured via a Composer package. The creators of the theme simply loves the Twig template language so much that it had to be bolted on to this theme aswell.

### VueJS
I also come with VueJS (v.3 and upwards) setup ready for your fancy vue-tastic components

### FontAwesome
By default, FontAwesome is installed and configured for a rich free icon library.

### GSAP
Since today's websites are often very "lively", I come packaged with Greensock to build your dream animations.

### Languages
The theme is essentially setup to work with Wordpress' own i18n system. It also has full support for the popular Polylang plugin, which the creators of this theme heavily recommend for stuff like static string translations & bilingual posts etc.

### Requirements
* Requires at least WordPress 6.1
* Webpack / Laravel Mix for bundling assets
* NodeJS v14.0 or later
* php version 8.1.xx or later
* Composer version 2.7.x or later
* npm v6 or later

## Getting Started
1. Clone/copy the whole ap-theme repository to your wp-content/themes/ directory
2. Run `composer install` to get the necessary composer packages.
    - If it starts crying about some version incompatibilities, run it with `--ignore-platform-reqs` and it should give in.
3. Run `npm install & npm run dev` to install all npm packages & get the initial assets bundled up.
4. If we are in luck, your site should now show as a totally blank page, with an indication, that the setup was succesful.

## Nice to know

### Development
- Get pagackes with `npm install` command
- Run development with `npm run watch` command
- Run production build with `npm run production` command (this also purges caches from edited assets by detecting version changes from /dist/mix-manifest.json)
- Please note that upon the initial installation, the common configuration files (really just theme.json & tailwindconfig.js) will have some stuff ready that you might want to quickly change like typography settings, colors etc. So have that in mind when you first start developing!

### Directory structure
Directory | Contents
| --- | --- |
/assets/ | development assets (example JS, SASS, fonts)
/assets/dist/ | production ready assets (processed, combined and optimized)
/inc/ | php files that are not part of template structure
/languages/ | translations
/templates/ | twig templates

### theme.json
- Setup global settings and styles for block editor. Read details from <a href="https://developer.wordpress.org/block-editor/how-to-guides/themes/theme-json/">Block Editor Handbook</a>.

More reading and examples from Fullsiteediting.com:
<a href="https://fullsiteediting.com/lessons/creating-theme-json/">Exercise: Creating theme.json</a> and
<a href="https://fullsiteediting.com/lessons/global-styles/">Global Styles & theme.json</a>


### tailwind.config.js
- Setup Tailwind CSS related settings. See detailed instructions from <a href="https://tailwindcss.com/docs">Tailwind CSS documentation</a>