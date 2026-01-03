<script lang="ts">
	import { Card, CardContent, CardHeader, CardTitle } from '@ui/card';
	import { Button } from '@ui/button';
	import { Slider } from '@ui/slider';
	import { Badge } from '@ui/badge';
	import Calculator from '@lucide/svelte/icons/calculator';
	import Clock from '@lucide/svelte/icons/clock';
	import DollarSign from '@lucide/svelte/icons/dollar-sign';
	import TrendingUp from '@lucide/svelte/icons/trending-up';
	import CheckCircle from '@lucide/svelte/icons/check-circle';

	let applications = $state([50]);
	let timePerApp = $state([2]); // hours

	const costPerApp = 0.1;
	const hourlyRate = 25; // assumed hourly rate for job seeker's time

	let totalCost = $derived(applications[0] * costPerApp);
	let timeSaved = $derived(applications[0] * timePerApp[0]);
	let moneySaved = $derived(timeSaved * hourlyRate);
	let netSavings = $derived(moneySaved - totalCost);

	const handleStartSaving = () => {
		// Placeholder for redirect
		console.log('Start saving clicked');
	};
</script>

<section
	class="bg-linear-to-br from-blue-50 to-indigo-50 py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28"
>
	<div class="container mx-auto px-4 sm:px-6 lg:px-8">
		<div class="mb-8 text-center sm:mb-12 lg:mb-16">
			<Badge variant="secondary" class="mb-4 px-3 py-1">
				<Calculator class="mr-1 h-3 w-3" />
				ROI Calculator
			</Badge>
			<h2 class="mb-4 text-2xl font-bold sm:text-3xl md:text-4xl lg:text-5xl">
				Calculate Your
				<span class="text-blue-600">Time & Money Savings</span>
			</h2>
			<p class="text-muted-foreground mx-auto max-w-2xl text-base sm:text-lg md:text-xl">
				See how much time and money you'll save by automating your job applications
			</p>
		</div>

		<div class="mx-auto max-w-6xl">
			<div class="grid items-start gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-12">
				<!-- Calculator Controls -->
				<Card class="order-2 lg:order-1">
					<CardHeader>
						<CardTitle class="flex items-center gap-2 text-lg sm:text-xl">
							<Calculator class="h-5 w-5 text-blue-600" />
							Customize Your Scenario
						</CardTitle>
					</CardHeader>
					<CardContent class="space-y-6 sm:space-y-8">
						<div>
							<label for="applications-slider" class="mb-3 block text-sm font-medium">
								Number of Applications per Month
							</label>
							<Slider
								type="multiple"
								bind:value={applications}
								max={200}
								min={10}
								step={10}
								class="mb-2"
							/>
							<div class="text-muted-foreground flex justify-between text-xs sm:text-sm">
								<span>10</span>
								<span class="font-semibold text-blue-600">{applications[0]} applications</span>
								<span>200</span>
							</div>
						</div>

						<div>
							<label for="time-slider" class="mb-3 block text-sm font-medium">
								Time per Manual Application (hours)
							</label>
							<Slider
								type="multiple"
								bind:value={timePerApp}
								max={5}
								min={0.5}
								step={0.5}
								class="mb-2"
							/>
							<div class="text-muted-foreground flex justify-between text-xs sm:text-sm">
								<span>0.5h</span>
								<span class="font-semibold text-blue-600">{timePerApp[0]}h per app</span>
								<span>5h</span>
							</div>
						</div>

						<div class="rounded-lg bg-slate-50 p-4">
							<h4 class="mb-2 text-sm font-semibold sm:text-base">
								What's included in each application:
							</h4>
							<ul class="text-muted-foreground space-y-1 text-xs sm:text-sm">
								<li class="flex items-center">
									<CheckCircle class="mr-2 h-3 w-3 shrink-0 text-green-500" />
									Custom resume generation
								</li>
								<li class="flex items-center">
									<CheckCircle class="mr-2 h-3 w-3 shrink-0 text-green-500" />
									Personalized cover letter
								</li>
								<li class="flex items-center">
									<CheckCircle class="mr-2 h-3 w-3 shrink-0 text-green-500" />
									Email delivery & tracking
								</li>
							</ul>
						</div>
					</CardContent>
				</Card>

				<!-- Results -->
				<div class="order-1 space-y-4 sm:space-y-6 lg:order-2">
					<Card class="bg-linear-to-r from-green-500 to-emerald-600 text-white">
						<CardContent class="p-4 sm:p-6">
							<div class="mb-2 flex items-center justify-between">
								<h3 class="text-sm font-semibold sm:text-base">Total Monthly Savings</h3>
								<TrendingUp class="h-5 w-5" />
							</div>
							<div class="text-2xl font-bold sm:text-3xl lg:text-4xl">
								${netSavings.toLocaleString()}
							</div>
							<p class="mt-1 text-xs opacity-90 sm:text-sm">
								{netSavings > 0 ? 'You save money!' : 'Investment in your career'}
							</p>
						</CardContent>
					</Card>

					<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
						<Card>
							<CardContent class="p-4 sm:p-6">
								<div class="mb-2 flex items-center justify-between">
									<h3 class="text-xs font-semibold sm:text-sm">Time Saved</h3>
									<Clock class="h-4 w-4 text-blue-600" />
								</div>
								<div class="text-xl font-bold text-blue-600 sm:text-2xl">{timeSaved}h</div>
								<p class="text-muted-foreground text-xs">≈ {Math.round(timeSaved / 8)} work days</p>
							</CardContent>
						</Card>

						<Card>
							<CardContent class="p-4 sm:p-6">
								<div class="mb-2 flex items-center justify-between">
									<h3 class="text-xs font-semibold sm:text-sm">Service Cost</h3>
									<DollarSign class="h-4 w-4 text-purple-600" />
								</div>
								<div class="text-xl font-bold text-purple-600 sm:text-2xl">${totalCost}</div>
								<p class="text-muted-foreground text-xs">${costPerApp} per application</p>
							</CardContent>
						</Card>
					</div>

					<Card class="border-blue-200 bg-blue-50">
						<CardContent class="p-4 sm:p-6">
							<h3 class="mb-3 text-sm font-semibold sm:text-base">Your ROI Breakdown</h3>
							<div class="space-y-2 text-xs sm:text-sm">
								<div class="flex justify-between">
									<span>Time value ({timeSaved}h × $25/h)</span>
									<span class="font-semibold text-green-600">+${moneySaved}</span>
								</div>
								<div class="flex justify-between">
									<span>Service cost ({applications[0]} × $0.10)</span>
									<span class="font-semibold text-red-600">-${totalCost}</span>
								</div>
								<hr class="my-2" />
								<div class="flex justify-between font-bold">
									<span>Net Savings</span>
									<span class={netSavings > 0 ? 'text-green-600' : 'text-blue-600'}>
										${netSavings}
									</span>
								</div>
							</div>
						</CardContent>
					</Card>

					<Button
						onclick={handleStartSaving}
						size="lg"
						class="w-full bg-blue-600 text-sm hover:bg-blue-700 sm:text-base"
					>
						Start Saving Time & Money
					</Button>
				</div>
			</div>
		</div>
	</div>
</section>
