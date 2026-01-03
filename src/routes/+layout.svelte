<script lang="ts">
	import '../styles/app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { Toaster } from '@ui/sonner';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<title>ResuMail - AI-Powered Job Application Assistant</title>
	<meta
		name="description"
		content="Automate your job search with ResuMail. Create personalized resumes and send tailored cold emails to multiple companies using simple spreadsheets."
	/>
	<meta
		name="keywords"
		content="job seeker, resume builder, personalized resumes, cold emails, job applications, Google Sheets integration, automated outreach, career tools, AI job assistant, batch emailing"
	/>
	<meta name="author" content="Maruf & Rizu" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="ResuMail - AI-Powered Job Application Assistant" />
	<meta
		property="og:description"
		content="Automate personalized resume creation and cold email outreach. Connect Google Sheets to send tailored applications to multiple companies effortlessly."
	/>
	<meta property="og:site_name" content="ResuMail" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="ResuMail - AI-Powered Job Application Assistant" />
	<meta
		name="twitter:description"
		content="Streamline your job search with personalized resumes and automated cold emails using Google Sheets."
	/>
</svelte:head>

{@render children()}
<Toaster />
