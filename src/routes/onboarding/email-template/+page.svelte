<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { gsap } from 'gsap';
	import { Button } from '@ui/button';
	import { Card, CardContent } from '@ui/card';
	import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@ui/tooltip';

	let template = $state('');
	let showVariables = $state(false);
	let containerRef: HTMLDivElement;
	let editorRef: HTMLDivElement;

	const variables = ['{{job_title}}', '{{company_name}}', '{{hiring_manager}}', '{{position}}'];

	onMount(() => {
		gsap.fromTo(
			containerRef,
			{ opacity: 0, x: 20 },
			{ opacity: 1, x: 0, duration: 0.5, ease: 'power2.out' }
		);
	});

	const insertVariable = (variable: string): void => {
		// Insert variable into template
		template = template + ' ' + variable;

		// Bounce animation
		if (editorRef) {
			gsap.fromTo(
				editorRef,
				{ scale: 1.02 },
				{
					scale: 1,
					duration: 0.3,
					ease: 'elastic.out(1, 0.5)'
				}
			);
		}
	};

	const handleContinue = (): void => {
		gsap.to(containerRef, {
			opacity: 0,
			x: -20,
			duration: 0.3,
			onComplete: () => {
				goto('/onboarding/resume');
			}
		});
	};
</script>

<div
	bind:this={containerRef}
	class="container mx-auto flex min-h-screen flex-col items-center justify-center p-4"
>
	<div class="w-full max-w-4xl space-y-8">
		<div class="space-y-2 text-center">
			<h1 class="text-3xl font-bold tracking-tight">Create Your Email Template</h1>
			<p class="text-muted-foreground">
				Customize your email template with placeholders for personalization
			</p>
		</div>

		<div class="grid grid-cols-1 gap-6 md:grid-cols-4">
			<div class="md:col-span-3">
				<Card>
					<CardContent class="p-6">
						<div
							bind:this={editorRef}
							contenteditable="true"
							class="min-h-75 rounded-md border p-4 focus:outline-none focus:ring-2 focus:ring-primary/50"
							oninput={(e) => (template = (e.target as HTMLDivElement).innerText)}
						>
							{#if !template}
								<span class="text-muted-foreground">Write your email template here...</span>
							{/if}
						</div>
					</CardContent>
				</Card>
			</div>

			<div class="space-y-4">
				<Card>
					<CardContent class="p-4">
						<div class="space-y-3">
							<div class="flex items-center justify-between">
								<h3 class="text-sm font-medium">Variables</h3>
								<Button variant="ghost" size="sm" onclick={() => (showVariables = !showVariables)}>
									{showVariables ? 'Hide' : 'Show'}
								</Button>
							</div>

							{#if showVariables}
								<div class="grid grid-cols-2 gap-2">
									{#each variables as variable, index}
										<TooltipProvider>
											<Tooltip>
												<TooltipTrigger>
													<Button
														variant="outline"
														size="sm"
														class="text-xs"
														onclick={() => insertVariable(variable)}
													>
														{variable}
													</Button>
												</TooltipTrigger>
												<TooltipContent side="right">
													<p>Click to insert {variable}</p>
												</TooltipContent>
											</Tooltip>
										</TooltipProvider>
									{/each}
								</div>
							{/if}
						</div>
					</CardContent>
				</Card>

				<div class="flex justify-end pt-4">
					<Button onclick={handleContinue} disabled={!template.trim()}>
						Continue to Resume Builder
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
		</div>
	</div>
</div>
