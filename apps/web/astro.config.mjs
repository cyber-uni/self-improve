// @ts-check
import starlight from '@astrojs/starlight'
import { defineConfig } from 'astro/config'

// A project Pages site, served under /self-improve/. Links in content hard-code that prefix, and
// scripts/check-links.mjs fails the build on one that leads nowhere.
export default defineConfig({
	site: 'https://cyber-uni.github.io',
	base: '/self-improve',
	integrations: [
		starlight({
			title: 'self-improve',
			description: 'An agent self-improvement loop: lessons from use become changes that you approve.',
			favicon: '/img/logo.svg',
			logo: { light: './src/assets/logo-light.svg', dark: './src/assets/logo-dark.svg', alt: '' },
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/cyber-uni/self-improve' }],
			editLink: { baseUrl: 'https://github.com/cyber-uni/self-improve/edit/main/apps/web/' },
			sidebar: [
				{ label: 'Introduction', slug: '' },
				{ label: 'Install', slug: 'install' },
				{ label: 'The reflect skill', slug: 'reflect' },
				{ label: 'How approvals work', slug: 'approvals' },
			],
		}),
	],
})
