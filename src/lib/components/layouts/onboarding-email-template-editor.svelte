<script lang="ts">
	import { Card, CardContent } from '@ui/card';
	import { Button } from '@ui/button';
	import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@ui/tooltip';
	import { gsap } from 'gsap';
	import { onMount } from 'svelte';

	interface Props {
		onComplete: () => void;
	}

	let { onComplete }: Props = $props();

	let templateContent = $state('');
	let variables = $state<string[]>(['company_name', 'job_title', 'hiring_manager', 'location']);
	let containerRef: HTMLDivElement;
	let editorRef: HTMLDivElement;
	let variablesRef: HTMLDivElement;

	onMount(() => {
		if (containerRef) {
			gsap.fromTo(containerRef, { x: '100%' }, { x: 0, duration: 0.7 });
		}
		if (editorRef && variablesRef) {
			gsap.fromTo(editorRef, { opacity: 0 }, { opacity: 1, duration: 0.5 });
			gsap.fromTo(variablesRef, { opacity: 0 }, { opacity: 1, duration: 0.5, delay: 0.2 });
		}
	});

	const handleVariableClick = (variable: string): void => {
		gsap.to(`#var-${variable}`, {
			scale: 1.1,
			duration: 0.15,
			yoyo: true,
			repeat: 1
		});
		templateContent = templateContent + `{${variable}}`;
	};

	const handleContinue = (): void => {
		gsap.to(containerRef, {
			opacity: 0,
			scale: 0.9,
			duration: 0.5,
			onComplete
		});
	};
</script>

<div bind:this={containerRef} class="flex h-full flex-col p-6">
	<h1 class="mb-6 text-2xl font-bold">Create Your First Email Template</h1>
	<div class="flex h-full flex-row gap-6">
		<div class="w-2/3" bind:this={editorRef}>
			<Card>
				<CardContent class="p-6">
					<TooltipProvider>
						<Tooltip>
							<TooltipTrigger>
								<div
									contenteditable="true"
									class="h-64 overflow-auto rounded-md border p-4"
									oninput={(e) => (templateContent = (e.target as HTMLDivElement).innerHTML)}
								>
									{#if !templateContent}
										<span class="text-muted-foreground">Write your email template here...</span>
									{/if}
								</div>
							</TooltipTrigger>
							<TooltipContent class="max-w-xs">
								Write a generic email that can be personalized with variables. Click a variable on
								the right to insert it.
							</TooltipContent>
						</Tooltip>
					</TooltipProvider>
				</CardContent>
			</Card>
		</div>
		<div class="w-1/3" bind:this={variablesRef}>
			<Card>
				<CardContent class="p-6">
					<h2 class="mb-4 text-lg font-semibold">Available Variables</h2>
					<div class="space-y-2">
						{#each variables as variable}
							<Button
								id="var-{variable}"
								variant="outline"
								class="w-full justify-start text-left"
								onclick={() => handleVariableClick(variable)}
							>
								{variable}
							</Button>
						{/each}
					</div>
				</CardContent>
			</Card>
		</div>
	</div>
	<Button class="mt-6 w-48" onclick={handleContinue} disabled={!templateContent}>
		Save & Continue
	</Button>
</div>
