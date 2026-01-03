<script lang="ts">
	import { Badge } from '@ui/badge';
	import { Card, CardContent } from '@ui/card';
	import { CheckCircle, Mail, Zap } from '@lucide/svelte';
	import HeroForm from './hero-form.svelte';

	const jobListings = [
		'Frontend Developer - Google',
		'React Engineer - Meta',
		'UI Developer - Apple',
		'Web Developer - Netflix'
	];
</script>

<section class="relative py-12 sm:py-16 md:py-20 lg:py-24 xl:py-32">
	<div class="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
		<div
			class="grid items-center gap-8 sm:gap-10 md:gap-12 lg:grid-cols-2 lg:gap-14 xl:gap-16 2xl:gap-20"
		>
			<!-- Left Side - Content -->
			<div class="space-y-8">
				<div class="space-y-4">
					<Badge variant="secondary" class="px-3 py-1">
						<Zap class="mr-1 h-3 w-3" />
						Join the Waitlist
					</Badge>
					<h1
						class="hero-title text-3xl leading-tight font-bold sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl"
					>
						Be First in Line for ResuMail's
						<span class="text-blue-600">Launch</span>
					</h1>
					<p
						class="hero-subtitle text-muted-foreground max-w-lg text-lg sm:text-xl md:text-2xl lg:text-xl xl:max-w-xl xl:text-2xl"
					>
						Join the waitlist to be among the first to access AI-powered resume customization and
						batch email campaigns. Revolutionize your job search.
					</p>
				</div>

				<div class="hero-cta space-y-4">
					<HeroForm />
					<p class="text-muted-foreground text-sm">
						Get notified when we launch • Early access for waitlist members
					</p>
				</div>
			</div>

			<!-- Right Side - Split Screen Animation -->
			<div class="relative">
				<div class="grid h-96 grid-cols-2 gap-4">
					<!-- Job Board Side -->
					<Card class="job-board bg-white/80 p-4 backdrop-blur-sm">
						<CardContent class="space-y-3 p-0">
							<h3 class="text-sm font-semibold">Job Listings</h3>
							{#each jobListings as job, index}
								<div class="rounded bg-slate-100 p-2 text-xs">
									{job}
								</div>
							{/each}
						</CardContent>
					</Card>

					<!-- Email Animation Side -->
					<Card class="email-animation bg-white/80 p-4 backdrop-blur-sm">
						<CardContent class="space-y-3 p-0">
							<h3 class="text-sm font-semibold">Personalized Emails</h3>
							{#each [1, 2, 3, 4] as _, index}
								<div class="flex items-center space-x-2">
									<Mail class="h-3 w-3 text-blue-500" />
									<div class="h-2 flex-1 rounded bg-blue-100">
										<div class="h-full animate-pulse rounded bg-blue-500" style="width: 80%"></div>
									</div>
									<CheckCircle class="h-3 w-3 text-green-500" />
								</div>
							{/each}
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	</div>
</section>
