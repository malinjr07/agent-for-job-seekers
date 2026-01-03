<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { gsap } from 'gsap';
	import { Button } from '@ui/button';
	import { Card, CardContent } from '@ui/card';
	import { Tabs, TabsContent, TabsList, TabsTrigger } from '@ui/tabs';

	let activeTab = $state('content');
	let containerRef: HTMLDivElement;
	let resumeData = $state({
		name: '',
		title: '',
		summary: ''
	});

	onMount(() => {
		gsap.fromTo(
			containerRef,
			{ opacity: 0, y: 20 },
			{ opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }
		);
	});

	const handleInputChange = (field: string, value: string): void => {
		resumeData = { ...resumeData, [field]: value };
	};

	const handleComplete = (): void => {
		gsap.to(containerRef, {
			opacity: 0,
			scale: 0.98,
			duration: 0.5,
			onComplete: () => {
				localStorage.setItem('onboardingCompleted', 'true');
				goto('/dashboard');
			}
		});
	};

	const handleBack = (): void => {
		history.back();
	};
</script>

<div bind:this={containerRef} class="container mx-auto min-h-screen p-6">
	<div class="mx-auto max-w-4xl">
		<div class="mb-8 space-y-2 text-center">
			<h1 class="text-3xl font-bold">Build Your Master Resume</h1>
			<p class="text-muted-foreground">Customize your resume content and design</p>
		</div>

		<Tabs bind:value={activeTab} class="space-y-6">
			<TabsList class="grid w-full grid-cols-2">
				<TabsTrigger value="content">Content</TabsTrigger>
				<TabsTrigger value="customize">Customize</TabsTrigger>
			</TabsList>

			<TabsContent value="content" class="space-y-6">
				<Card>
					<CardContent class="space-y-6 p-6">
						<div class="space-y-4">
							<h2 class="text-lg font-semibold">Basic Information</h2>
							<div class="grid grid-cols-2 gap-4">
								<div class="space-y-2">
									<label for="name" class="text-sm font-medium">Full Name</label>
									<input
										id="name"
										type="text"
										class="w-full rounded-md border p-2 text-sm"
										value={resumeData.name}
										oninput={(e) => handleInputChange('name', (e.target as HTMLInputElement).value)}
										placeholder="John Doe"
									/>
								</div>
								<div class="space-y-2">
									<label for="title" class="text-sm font-medium">Title</label>
									<input
										id="title"
										type="text"
										class="w-full rounded-md border p-2 text-sm"
										value={resumeData.title}
										oninput={(e) =>
											handleInputChange('title', (e.target as HTMLInputElement).value)}
										placeholder="e.g., Senior Software Engineer"
									/>
								</div>
							</div>
						</div>

						<div class="space-y-2">
							<label for="summary" class="text-sm font-medium">Summary</label>
							<textarea
								id="summary"
								class="min-h-[120px] w-full rounded-md border p-3 text-sm"
								value={resumeData.summary}
								oninput={(e) =>
									handleInputChange('summary', (e.target as HTMLTextAreaElement).value)}
								placeholder="A brief summary of your professional background..."
							></textarea>
						</div>
					</CardContent>
				</Card>
			</TabsContent>

			<TabsContent value="customize">
				<Card>
					<CardContent class="p-6">
						<h2 class="mb-4 text-lg font-semibold">Choose a Template</h2>
						<div class="grid grid-cols-3 gap-4">
							{#each ['Minimal', 'Professional', 'Creative'] as template}
								<button
									class="cursor-pointer rounded-md border p-4 transition-colors hover:border-primary"
									onclick={() => (activeTab = 'content')}
								>
									<div class="bg-muted/50 mb-2 h-32 rounded"></div>
									<p class="text-center text-sm">{template}</p>
								</button>
							{/each}
						</div>
					</CardContent>
				</Card>
			</TabsContent>
		</Tabs>

		<div class="mt-8 flex justify-between">
			<Button variant="outline" onclick={handleBack}>Back</Button>
			<Button onclick={handleComplete}>Finish & Go to Dashboard</Button>
		</div>
	</div>
</div>
