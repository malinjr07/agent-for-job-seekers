<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { gsap } from 'gsap';
	import { Button } from '@ui/button';
	import { Input } from '@ui/input';
	import { Card, CardContent } from '@ui/card';

	let sheetUrl = $state('');
	let headers = $state<string[]>([]);
	let containerRef: HTMLDivElement;

	onMount(() => {
		gsap.fromTo(
			containerRef,
			{ opacity: 0, y: 20 },
			{ opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
		);
	});

	const handleConnect = (): void => {
		// Simulate header detection
		headers = ['Job Title', 'Company', 'Location', 'Application Status'];

		// Animate header display
		gsap.fromTo(
			'.header-item',
			{ opacity: 0, x: -20 },
			{ opacity: 1, x: 0, duration: 0.3, stagger: 0.1 }
		);
	};

	const handleContinue = (): void => {
		gsap.to(containerRef, {
			opacity: 0,
			y: -20,
			duration: 0.3,
			onComplete: () => {
				goto('/onboarding/email-template');
			}
		});
	};
</script>

<div
	bind:this={containerRef}
	class="container mx-auto flex min-h-screen flex-col items-center justify-center p-4"
>
	<div class="w-full max-w-2xl space-y-8">
		<div class="space-y-2 text-center">
			<h1 class="text-3xl font-bold tracking-tight">Welcome to Job Seeker's Assistant</h1>
			<p class="text-muted-foreground">
				Let's get started by connecting your Google Sheet with job data
			</p>
		</div>

		<Card class="w-full">
			<CardContent class="p-6">
				<div class="space-y-6">
					<div class="space-y-2">
						<label for="sheet-url" class="text-sm font-medium">Google Sheet URL</label>
						<div class="flex gap-2">
							<Input
								id="sheet-url"
								placeholder="Paste your public Google Sheet URL"
								value={sheetUrl}
								oninput={(e) => (sheetUrl = (e.target as HTMLInputElement).value)}
								class="flex-1"
							/>
							<Button onclick={handleConnect}>Connect</Button>
						</div>
					</div>

					{#if headers.length > 0}
						<div class="space-y-2">
							<h3 class="text-sm font-medium">Detected Headers:</h3>
							<div class="grid grid-cols-2 gap-2">
								{#each headers as header, index}
									<div class="header-item bg-muted/50 rounded-md p-2 text-sm">
										{header}
									</div>
								{/each}
							</div>
						</div>
					{/if}

					<div class="flex justify-end">
						<Button onclick={handleContinue} disabled={headers.length === 0}>
							Continue to Email Template
							<svg
								xmlns="http://www.w3.org/2000/svg"
								width="16"
								height="16"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
								stroke-linecap="round"
								stroke-linejoin="round"
								class="ml-2"
							>
								<path d="M5 12h14" />
								<path d="m12 5 7 7-7 7" />
							</svg>
						</Button>
					</div>
				</div>
			</CardContent>
		</Card>
	</div>
</div>
