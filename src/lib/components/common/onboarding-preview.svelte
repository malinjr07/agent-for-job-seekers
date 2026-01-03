<script lang="ts">
	import { Card, CardContent } from '@ui/card';
	import { Button } from '@ui/button';
	import { Badge } from '@ui/badge';
	import { Progress } from '@ui/progress';
	import Mail from '@lucide/svelte/icons/mail';
	import FileText from '@lucide/svelte/icons/file-text';
	import BarChart3 from '@lucide/svelte/icons/bar-chart-3';
	import FileSpreadsheet from '@lucide/svelte/icons/file-spreadsheet';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import CheckCircle from '@lucide/svelte/icons/check-circle';
	import Play from '@lucide/svelte/icons/play';
	import Pause from '@lucide/svelte/icons/pause';

	const steps = [
		{
			id: 1,
			title: 'Connect Google Sheets',
			description: 'Paste your Google Sheets URL with job listings',
			icon: FileSpreadsheet,
			details:
				'Our system automatically detects column headers like Company, Position, Email, Location, etc.',
			color: 'bg-blue-500'
		},
		{
			id: 2,
			title: 'Create Email Template',
			description: 'Design your personalized email template',
			icon: Mail,
			details:
				'Use rich text editor with variables from your sheet headers. Preview how each email will look.',
			color: 'bg-green-500'
		},
		{
			id: 3,
			title: 'Build Your Resume',
			description: 'Customize your resume with our FlowCV-like editor',
			icon: FileText,
			details:
				'14 customizable sections, drag-and-drop reordering, and automatic skill prioritization.',
			color: 'bg-purple-500'
		},
		{
			id: 4,
			title: 'Launch & Track',
			description: 'Send applications and monitor results',
			icon: BarChart3,
			details:
				'Real-time delivery tracking, response monitoring, and detailed analytics dashboard.',
			color: 'bg-orange-500'
		}
	];

	let currentStep = $state(0);
	let isPlaying = $state(true);
	let progress = $state(0);

	let CurrentStepIcon = $derived(steps[currentStep].icon);

	$effect(() => {
		if (!isPlaying) return;

		const interval = setInterval(() => {
			if (progress >= 100) {
				currentStep = (currentStep + 1) % steps.length;
				progress = 0;
			} else {
				progress = progress + 1;
			}
		}, 30);

		return () => clearInterval(interval);
	});

	const handleStepClick = (index: number): void => {
		currentStep = index;
		progress = 0;
		isPlaying = false;
	};

	const handleStartTrial = () => {
		// Placeholder for redirect
		console.log('Start trial clicked');
	};
</script>

<section class="bg-linear-to-br from-slate-50 to-blue-50 py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28">
	<div class="container mx-auto px-4 sm:px-6 lg:px-8">
		<div class="mb-8 text-center sm:mb-12 lg:mb-16">
			<Badge variant="secondary" class="mb-4 px-3 py-1">
				<Play class="mr-1 h-3 w-3" />
				How It Works
			</Badge>
			<h2 class="mb-4 text-2xl font-bold sm:text-3xl md:text-4xl lg:text-5xl">
				From Setup to Success in
				<span class="text-blue-600">4 Simple Steps</span>
			</h2>
			<p class="text-muted-foreground mx-auto max-w-2xl text-base sm:text-lg md:text-xl">
				See exactly how our platform transforms your job search workflow
			</p>
		</div>

		<div class="mx-auto max-w-7xl">
			<!-- Step Navigation -->
			<div class="flex flex-col gap-6 sm:gap-8 lg:flex-row lg:gap-12">
				<!-- Steps Sidebar -->
				<div class="lg:w-1/3">
					<div
						class="flex gap-2 overflow-x-auto pb-4 sm:gap-4 lg:flex-col lg:overflow-x-visible lg:pb-0"
					>
						{#each steps as step, index}
							{@const Icon = step.icon}
							{@const isActive = currentStep === index}
							{@const isCompleted = currentStep > index}
							<button
								onclick={() => handleStepClick(index)}
								class="flex min-w-70 items-center gap-3 rounded-lg p-3 text-left transition-all sm:min-w-0 sm:gap-4 sm:p-4 {isActive
									? 'border-2 border-blue-200 bg-white shadow-lg'
									: 'bg-white/50 hover:bg-white/80'}"
							>
								<div
									class="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg sm:h-12 sm:w-12 {isCompleted
										? 'bg-green-500'
										: step.color}"
								>
									{#if isCompleted}
										<CheckCircle class="h-5 w-5 text-white sm:h-6 sm:w-6" />
									{:else}
										<Icon class="h-5 w-5 text-white sm:h-6 sm:w-6" />
									{/if}
								</div>
								<div class="min-w-0 flex-1">
									<h3 class="mb-1 text-sm font-semibold sm:text-base">
										{step.title}
									</h3>
									<p class="text-muted-foreground text-xs sm:text-sm">
										{step.description}
									</p>
									{#if isActive}
										<Progress value={progress} class="mt-2 h-1" />
									{/if}
								</div>
							</button>
						{/each}
					</div>

					<div class="mt-6 flex items-center gap-3 sm:mt-8">
						<Button
							variant="outline"
							size="sm"
							onclick={() => (isPlaying = !isPlaying)}
							class="flex items-center gap-2"
						>
							{#if isPlaying}
								<Pause class="h-3 w-3" />
							{:else}
								<Play class="h-3 w-3" />
							{/if}
							{isPlaying ? 'Pause' : 'Play'}
						</Button>
						<span class="text-muted-foreground text-xs sm:text-sm">Auto-advancing demo</span>
					</div>
				</div>

				<!-- Step Content -->
				<div class="lg:w-2/3">
					<Card class="h-full">
						<CardContent class="p-6 sm:p-8">
							<div class="mb-6">
								<div class="mb-4 flex items-center gap-3">
									<div
										class="flex h-8 w-8 items-center justify-center rounded-lg {steps[currentStep]
											.color}"
									>
										<CurrentStepIcon class="h-4 w-4 text-white" />
									</div>
									<h3 class="text-xl font-bold sm:text-2xl">
										{steps[currentStep].title}
									</h3>
								</div>
								<p class="text-muted-foreground mb-6 text-sm sm:text-base">
									{steps[currentStep].details}
								</p>
							</div>

							<!-- Step-specific content -->
							<div
								class="flex min-h-50 items-center justify-center rounded-lg bg-slate-50 p-4 sm:min-h-75 sm:p-6"
							>
								{#if currentStep === 0}
									<div class="w-full max-w-md space-y-4 text-center">
										<div class="rounded-lg bg-green-100 p-3">
											<FileSpreadsheet class="mx-auto mb-2 h-8 w-8 text-green-600" />
											<p class="text-sm font-medium">Google Sheets Connected</p>
										</div>
										<div class="space-y-2 text-left">
											<div class="flex justify-between text-xs sm:text-sm">
												<span>Company</span>
												<CheckCircle class="h-4 w-4 text-green-500" />
											</div>
											<div class="flex justify-between text-xs sm:text-sm">
												<span>Position</span>
												<CheckCircle class="h-4 w-4 text-green-500" />
											</div>
											<div class="flex justify-between text-xs sm:text-sm">
												<span>Email</span>
												<CheckCircle class="h-4 w-4 text-green-500" />
											</div>
											<div class="flex justify-between text-xs sm:text-sm">
												<span>Location</span>
												<CheckCircle class="h-4 w-4 text-green-500" />
											</div>
										</div>
									</div>
								{:else if currentStep === 1}
									<div class="w-full max-w-md space-y-4">
										<div class="rounded border-2 border-dashed border-gray-300 bg-white p-4">
											<p class="mb-2 text-xs text-gray-600 sm:text-sm">Email Template Preview:</p>
											<div class="text-xs sm:text-sm">
												<p>
													Hi
													<span class="rounded bg-blue-100 px-1">{'{{Name}}'}</span>,
												</p>
												<p class="mt-2">
													I'm interested in the
													<span class="rounded bg-blue-100 px-1">{'{{Position}}'}</span>
													role at
													<span class="rounded bg-blue-100 px-1">{'{{Company}}'}</span>.
												</p>
											</div>
										</div>
										<div class="flex items-center gap-2 text-xs text-green-600 sm:text-sm">
											<CheckCircle class="h-4 w-4" />
											Variables automatically populated
										</div>
									</div>
								{:else if currentStep === 2}
									<div class="w-full max-w-md space-y-4">
										<div class="rounded bg-white p-4 shadow-sm">
											<div class="mb-3 flex items-center gap-2">
												<FileText class="h-5 w-5 text-blue-600" />
												<span class="text-sm font-medium">Resume Builder</span>
											</div>
											<div class="space-y-2 text-xs">
												<div class="flex items-center gap-2">
													<div class="h-2 w-2 rounded bg-blue-500"></div>
													<span>Basic Information</span>
												</div>
												<div class="flex items-center gap-2">
													<div class="h-2 w-2 rounded bg-green-500"></div>
													<span>Professional Experience</span>
												</div>
												<div class="flex items-center gap-2">
													<div class="h-2 w-2 rounded bg-purple-500"></div>
													<span>Skills (Auto-reordered)</span>
												</div>
												<div class="flex items-center gap-2">
													<div class="h-2 w-2 rounded bg-orange-500"></div>
													<span>Education</span>
												</div>
											</div>
										</div>
									</div>
								{:else if currentStep === 3}
									<div class="w-full max-w-md space-y-4">
										<div class="grid grid-cols-2 gap-4">
											<div class="rounded bg-white p-3 text-center">
												<div class="text-lg font-bold text-green-600 sm:text-xl">89%</div>
												<div class="text-muted-foreground text-xs">Delivered</div>
											</div>
											<div class="rounded bg-white p-3 text-center">
												<div class="text-lg font-bold text-blue-600 sm:text-xl">23%</div>
												<div class="text-muted-foreground text-xs">Opened</div>
											</div>
											<div class="rounded bg-white p-3 text-center">
												<div class="text-lg font-bold text-purple-600 sm:text-xl">12</div>
												<div class="text-muted-foreground text-xs">Responses</div>
											</div>
											<div class="rounded bg-white p-3 text-center">
												<div class="text-lg font-bold text-orange-600 sm:text-xl">5</div>
												<div class="text-muted-foreground text-xs">Interviews</div>
											</div>
										</div>
									</div>
								{/if}
							</div>

							<div class="mt-6 flex items-center justify-between">
								<div class="text-muted-foreground text-xs sm:text-sm">
									Step {currentStep + 1} of {steps.length}
								</div>
								<Button
									variant="outline"
									size="sm"
									onclick={() => (currentStep = (currentStep + 1) % steps.length)}
									class="flex items-center gap-2"
								>
									Next Step
									<ArrowRight class="h-3 w-3" />
								</Button>
							</div>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>

		<div class="mt-8 text-center sm:mt-12">
			<Button size="lg" onclick={handleStartTrial} class="bg-blue-600 hover:bg-blue-700">
				Start Your Free Trial
			</Button>
			<p class="text-muted-foreground mt-2 text-xs sm:text-sm">
				No credit card required • Setup takes less than 5 minutes
			</p>
		</div>
	</div>
</section>
