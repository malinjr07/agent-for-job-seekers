<script lang="ts">
	import { Tabs, TabsContent, TabsList, TabsTrigger } from '@ui/tabs';
	import { Card, CardContent } from '@ui/card';
	import { Button } from '@ui/button';
	import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@ui/tooltip';
	import { gsap } from 'gsap';
	import { onMount } from 'svelte';

	interface Props {
		onComplete: () => void;
	}

	let { onComplete }: Props = $props();

	let activeTab = $state('content');
	let previewUpdated = $state(false);
	let containerRef = $state<HTMLDivElement>();
	let contentTabRef = $state<HTMLDivElement>();
	let customizeTabRef = $state<HTMLDivElement>();
	let previewRef = $state<HTMLDivElement>();
	let tourStep = $state(0);

	const startTour = (): (() => void) => {
		tourStep = 1;
		const timer1 = setTimeout(() => (tourStep = 2), 3000);
		const timer2 = setTimeout(() => (tourStep = 3), 6000);
		const timer3 = setTimeout(() => (tourStep = 0), 9000);
		return (): void => {
			clearTimeout(timer1);
			clearTimeout(timer2);
			clearTimeout(timer3);
		};
	};

	onMount(() => {
		if (containerRef) {
			gsap.fromTo(containerRef, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.7 });
		}
		const cleanup = startTour();
		return cleanup;
	});

	$effect(() => {
		if (tourStep > 0) {
			gsap.fromTo(
				`.tour-step-${tourStep}`,
				{ opacity: 0, scale: 0.8 },
				{ opacity: 1, scale: 1, duration: 0.5, ease: 'back.out' }
			);
		}
	});

	const handleContentChange = (): void => {
		previewUpdated = true;
		if (previewRef) {
			gsap.to(previewRef, {
				backgroundColor: 'rgba(59, 130, 246, 0.1)',
				duration: 0.25,
				yoyo: true,
				repeat: 1
			});
		}
		setTimeout(() => (previewUpdated = false), 500);
	};

	const handleFinish = (): void => {
		if (!containerRef) return;
		gsap.to(containerRef, {
			opacity: 0,
			duration: 1,
			onComplete: () => {
				onComplete();
			}
		});
	};
</script>

<div bind:this={containerRef} class="relative flex h-full flex-col p-6">
	<h1 class="mb-6 text-2xl font-bold">Build Your Master Resume</h1>
	<div class="flex h-full flex-row gap-6">
		<div class="w-1/3">
			<Card>
				<CardContent class="p-0">
					<Tabs bind:value={activeTab}>
						<TabsList class="grid w-full grid-cols-2">
							<TabsTrigger value="content">Content</TabsTrigger>
							<TabsTrigger value="customize">Customize</TabsTrigger>
						</TabsList>
						<TabsContent value="content" class="relative space-y-4 p-4" bind:ref={contentTabRef}>
							<TooltipProvider>
								<Tooltip open={tourStep === 1}>
									<TooltipTrigger>
										<div>
											<h2 class="font-semibold">Basic Information</h2>
											<div class="space-y-4 rounded-md border p-4">Basic Info Form</div>
											<h2 class="mt-4 font-semibold">About Me</h2>
											<div class="space-y-4 rounded-md border p-4">About Me Form</div>
											<Button class="mt-4 w-full" onclick={handleContentChange}>Add Content</Button>
										</div>
									</TooltipTrigger>
									<TooltipContent class="tour-step-1 max-w-xs" side="right">
										Add and edit your resume content here. Fill out the basic sections to see the
										preview update.
									</TooltipContent>
								</Tooltip>
							</TooltipProvider>
						</TabsContent>
						<TabsContent
							value="customize"
							class="relative space-y-4 p-4"
							bind:ref={customizeTabRef}
						>
							<TooltipProvider>
								<Tooltip open={tourStep === 2}>
									<TooltipTrigger>
										<div>
											<h2 class="font-semibold">Template & Style</h2>
											<div class="rounded-md border p-4">Customization Options</div>
										</div>
									</TooltipTrigger>
									<TooltipContent class="tour-step-2 max-w-xs" side="right">
										Customize the look of your resume with templates, colors, and fonts.
									</TooltipContent>
								</Tooltip>
							</TooltipProvider>
						</TabsContent>
					</Tabs>
				</CardContent>
			</Card>
		</div>
		<div class="w-2/3">
			<Card>
				<CardContent class="relative p-6">
					<TooltipProvider>
						<Tooltip open={tourStep === 3}>
							<TooltipTrigger>
								<div bind:this={previewRef} class="h-full rounded-md border p-4">
									Resume Live Preview
								</div>
							</TooltipTrigger>
							<TooltipContent class="tour-step-3 max-w-xs" side="left">
								See your resume update in real-time as you edit content or customize styles.
							</TooltipContent>
						</Tooltip>
					</TooltipProvider>
				</CardContent>
			</Card>
		</div>
	</div>
	<Button class="mt-6 w-48" onclick={handleFinish}>Finish Onboarding</Button>
</div>
