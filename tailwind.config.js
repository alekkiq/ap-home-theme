const _ = require("lodash");
const plugin = require("tailwindcss/plugin");

module.exports = {
	// - - - - - - - - - - - - - - -
	// Content Configuration: https://tailwindcss.com/docs/content-configuration
	// - - - - - - - - - - - - - - -
	content: require('fast-glob').sync([ //
		'./inc/*/*.php',
		'./templates/*.php',
		'./template-parts/*/*.php',
		'./templates/**/*.twig',
		'./blocks/*/*.twig',
		'./blocks/*/*.php',
		'./assets/js/*.js',
		'./assets/scss/*/*.scss',
		'./*.php',
		'./safelist.txt'
	]),

	// - - - - - - - - - - - - - - -
	// Theme Configuration: https://tailwindcss.com/docs/theme
	// - - - - - - - - - - - - - - -
	theme: {
		screens: {
			// Breakpoints: https://tailwindcss.com/docs/breakpoints#custom-media-queries
			// => @media (min-width: your-value) { ... }
			'xxs': '414px',
			'xs': '481px',
			'sm': '768px',
			'md': '1024px',
			'lg': '1280px',
			'xl': '1624px',
			'menu': '992px' // If you change this, update value also to /assets/js/discloserMenu.js.

		},
		colors: {
			// Customizing Colors: https://tailwindcss.com/docs/customizing-colors
			transparent: 'transparent',
			current: 'currentColor',
			black: 'var(--wp--preset--color--black)',
			white: 'var(--wp--preset--color--white)',
			darkgray: 'var(--wp--preset--color--darkgray)',
			gray: 'var(--wp--preset--color--gray)',
			lightgray: 'var(--wp--preset--color--lightgray)',
			primary: 'var(--wp--preset--color--primary)',
			primary80: 'var(--wp--preset--color--primary-80)',
			primary60: 'var(--wp--preset--color--primary-60)',
			primary40: 'var(--wp--preset--color--primary-40)',
			primary20: 'var(--wp--preset--color--primary-20)',
			secondary: 'var(--wp--preset--color--secondary)',
			darkpurple: 'var(--wp--preset--color--dark-purple)',
			darkpurple80: 'var(--wp--preset--color--dark-purple-80)',
			darkpurple60: 'var(--wp--preset--color--dark-purple-60)',
			darkpurple40: 'var(--wp--preset--color--dark-purple-40)',
			darkpurple20: 'var(--wp--preset--color--dark-purple-20)',
			lightpurple: 'var(--wp--preset--color--light-purple)',
			lightpurple20: 'var(--wp--preset--color--light-purple-20)',
			gold: 'var(--wp--preset--color--gold)',
			gold80: 'var(--wp--preset--color--gold-80)',
			highlightgold: 'var(--wp--preset--color--highlight-gold)',
			darkwhite: 'var(--wp--preset--color--dark-white)',
			lavender: 'var(--wp--preset--color--lavender)',
			red: 'var(--wp--preset--color--red)'
		},
		fontFamily: {
			// Font Family: https://tailwindcss.com/docs/font-family
			mono: 'var(--wp--preset--font-family--mono-font)',
			main: 'var(--wp--preset--font-family--main-font)',
			heading: 'var(--wp--preset--font-family--heading-font)',
			sans: ['Roboto', 'Oxygen-Sans', 'Ubuntu', 'Cantarell', 'Helvetica\\ Neue', 'sans-serif'],
			highlight: 'var(--wp--preset--font-family--highlight-font)',
		},
		fontSize: {
			// Font Size: https://tailwindcss.com/docs/font-size
			'tiny': 'var(--wp--preset--font-size--tiny)',
			'sm': 'var(--wp--preset--font-size--small)',
			'base': 'var(--wp--preset--font-size--normal)',
			'md': 'var(--wp--preset--font-size--medium)',
			'lg': 'var(--wp--preset--font-size--large)',
			'xl': 'var(--wp--preset--font-size--xlarge)',
			'huge': 'var(--wp--preset--font-size--huge)',
			'gigantic': 'var(--wp--preset--font-size--gigantic)',
		},

		// - - - - - - - - - - - - - - -
		// Extending the default theme: https://tailwindcss.com/docs/theme#extending-the-default-theme
		// - - - - - - - - - - - - - - -
		extend: {
			spacing: {
				// Spacing scale: https://tailwindcss.com/docs/customizing-spacing#extending-the-default-spacing-scale
				'xs': '1rem',
				's': '1.5rem',
				'md': '2rem',
				'lg': '4rem',
				'xl': '6rem',
				'xxl': '8rem',
			},
			gap: {
				'default': '1.5rem',
			},
			width: {
				'content': 'var(--theme--layout--contentSize)',
				'wide': 'var(--theme--layout--wideSize)',
				'ultrawide': 'var(--theme--layout--ultraWideSize)'
			},
			minWidth: {
				// https://tailwindcss.com/docs/min-width
				'40': '10rem',
			},
			maxWidth: {
				// https://tailwindcss.com/docs/max-width
				'1/4': '25%',
				'1/2': '50%',
				'3/4': '75%',
				'2xs': '16rem',
				'content': 'var(--theme--layout--contentSize)',
				'wide': 'var(--theme--layout--wideSize)',
				'ultrawide': 'var(--theme--layout--ultraWideSize)'
			},
			height: theme => ({
				// https://sung.codes/blog/2020/02/05/extending-tailwind-css-screen-height-utility/
				'128': '32rem',
			}),
		},
	},

	// - - - - - - - - - - - - - - -
	// Core Plugins: https://tailwindcss.com/docs/configuration#core-plugins
	// - - - - - - - - - - - - - - -
	corePlugins: {
		container: false, // Deactivate container classes to support WordPress block editor.
		blur: false, // Deactive blur in decrease outputed CSS size.
		animation: false, // Deactive animation in decrease outputed CSS size.
		preflight: false, // Disable default preflight to create own for frontend only.
	},

	// - - - - - - - - - - - - - - -
	// Plugins: https://tailwindcss.com/docs/plugins
	// - - - - - - - - - - - - - - -
	plugins: [
		plugin(function ({ addVariant, e }) {
			addVariant('descendants', '& *');
			addVariant('child', '& > *')
			addVariant('hocus', ['&:hover', '&:focus', '&:active']);
			addVariant('group-hocus', [
				'.group:hover &',
				'.group:focus &',
				'.group:active &',
			]);
			addVariant('no-animate', ({ modifySelectors }) => {
				modifySelectors(({ className }) => {
					return `html.no-animate .${className}`;
				});
			});
			addVariant('group-open', ({ modifySelectors, separator }) => {
				modifySelectors(({ className }) => {
					return `.group[open] .${e(`group-open${separator}${className}`)}`;
				});
			});
		}),
	]
};