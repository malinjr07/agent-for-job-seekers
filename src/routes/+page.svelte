<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap } from 'gsap';
	import { ScrollTrigger } from 'gsap/ScrollTrigger';
	import { Button } from '@ui/button';
	import { Input } from '@ui/input';
	import { Card, CardContent } from '@ui/card';
	import Mail from '@lucide/svelte/icons/mail';
	import FileText from '@lucide/svelte/icons/file-text';
	import Users from '@lucide/svelte/icons/users';
	import CheckCircle from '@lucide/svelte/icons/check-circle';
	import Target from '@lucide/svelte/icons/target';
	import Clock from '@lucide/svelte/icons/clock';
	import TrendingUp from '@lucide/svelte/icons/trending-up';
	import { toast } from 'svelte-sonner';
	import PricingCalculator from '@common/pricing-calculator.svelte';
	import FAQSection from '@common/faq-section.svelte';
	import OnboardingPreview from '@common/onboarding-preview.svelte';
	import HeroSection from '@common/hero-section.svelte';

	let counterRef: HTMLElement;
	let statsRef: HTMLElement;

	// CTA form state
	let ctaEmail = $state('');
	let ctaError = $state('');
	let ctaIsSubmitting = $state(false);
	let ctaCooldown = $state(0);

	$effect(() => {
		if (ctaCooldown > 0) {
			const timer = setTimeout(() => (ctaCooldown = ctaCooldown - 1), 1000);
			return () => clearTimeout(timer);
		}
	});

	onMount(() => {
		if (typeof window !== 'undefined') {
			gsap.registerPlugin(ScrollTrigger);
		}

		const ctx = gsap.context(() => {
			// Hero animation
			gsap.fromTo(
				'.hero-title',
				{ opacity: 0, y: 50 },
				{ opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
			);

			gsap.fromTo(
				'.hero-subtitle',
				{ opacity: 0, y: 30 },
				{ opacity: 1, y: 0, duration: 1, delay: 0.2, ease: 'power3.out' }
			);

			gsap.fromTo(
				'.hero-cta',
				{ opacity: 0, y: 20 },
				{ opacity: 1, y: 0, duration: 1, delay: 0.4, ease: 'power3.out' }
			);

			// Split screen animation
			gsap.fromTo(
				'.job-board',
				{ x: -100, opacity: 0 },
				{ x: 0, opacity: 1, duration: 1.2, delay: 0.6, ease: 'power3.out' }
			);

			gsap.fromTo(
				'.email-animation',
				{ x: 100, opacity: 0 },
				{ x: 0, opacity: 1, duration: 1.2, delay: 0.8, ease: 'power3.out' }
			);

			// Counter animation
			gsap.fromTo(
				'.counter-item',
				{ scale: 0.8, opacity: 0 },
				{
					scale: 1,
					opacity: 1,
					duration: 0.6,
					stagger: 0.1,
					scrollTrigger: {
						trigger: counterRef,
						start: 'top 80%'
					}
				}
			);

			// Stats animation
			gsap.fromTo(
				'.stat-card',
				{ y: 50, opacity: 0 },
				{
					y: 0,
					opacity: 1,
					duration: 0.8,
					stagger: 0.2,
					scrollTrigger: {
						trigger: statsRef,
						start: 'top 80%'
					}
				}
			);
		});

		return () => ctx.revert();
	});

	const validateEmail = (email: string): boolean => {
		const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return re.test(email);
	};

	const handleCtaSubmit = async (): Promise<void> => {
		ctaError = '';
		ctaIsSubmitting = true;

		try {
			if (!ctaEmail) {
				ctaError = 'Email is required';
				return;
			}

			if (!validateEmail(ctaEmail)) {
				ctaError = 'Please enter a valid email address';
				return;
			}

			if (ctaCooldown > 0) {
				ctaError = `Please wait ${ctaCooldown} seconds before submitting again.`;
				return;
			}

			// Check localStorage for recent submission
			const lastSubmission = localStorage.getItem('cta_waitlist_last_submission');
			if (lastSubmission && Date.now() - parseInt(lastSubmission) < 60000) {
				ctaError = 'Please wait before submitting again.';
				return;
			}

			const { addToWaitlist } = await import('@services/waitlist');
			const result = await addToWaitlist(ctaEmail);

			if (result.success) {
				toast.success("Successfully joined the waitlist! We'll notify you when we launch.");
				ctaEmail = '';
				localStorage.setItem('cta_waitlist_last_submission', Date.now().toString());
				ctaCooldown = 60;
			} else {
				ctaError = result.message;
			}
		} catch (err) {
			console.error('Error during CTA form submission:', err);
			ctaError = 'An error occurred. Please try again.';
		} finally {
			ctaIsSubmitting = false;
		}
	};
</script>

<div class="min-h-screen bg-linear-to-br from-slate-50 to-blue-50">
	<!-- Sticky Social Proof Strip -->
	<div class="sticky top-0 z-50 border-b bg-white/90 backdrop-blur-sm">
		<div class="container mx-auto px-4">
			<div class="text-muted-foreground flex items-center justify-center space-x-8 text-sm">
				<div class="flex items-center space-x-2">
					<Users class="h-4 w-4" />
					<span>12K+ users</span>
				</div>
				<div class="flex items-center space-x-2">
					<Mail class="h-4 w-4" />
					<span>3M+ personalized emails sent</span>
				</div>
				<div class="flex items-center space-x-2">
					<CheckCircle class="h-4 w-4 text-green-500" />
					<span>89% delivery rate</span>
				</div>
			</div>
		</div>
	</div>

	<!-- Hero Section -->
	<HeroSection />

	<!-- Live Counter Demo -->
	<section
		class="bg-white py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 2xl:py-32"
		bind:this={counterRef}
	>
		<div class="container mx-auto px-4 text-center sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
			<h2
				class="mb-4 text-2xl font-bold sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl"
			>
				Watch Applications Being Sent
				<span class="text-blue-600">Right Now</span>
			</h2>
			<div
				class="mx-auto grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 md:gap-8"
			>
				<div class="counter-item">
					<div class="mb-2 text-4xl font-bold text-blue-600">1,247</div>
					<div class="text-muted-foreground">Resumes Customized Today</div>
				</div>
				<div class="counter-item">
					<div class="mb-2 text-4xl font-bold text-green-600">892</div>
					<div class="text-muted-foreground">Emails Delivered</div>
				</div>
				<div class="counter-item">
					<div class="mb-2 text-4xl font-bold text-purple-600">156</div>
					<div class="text-muted-foreground">Interview Requests</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Problem Agitation - Story Format -->
	<section
		class="bg-linear-to-r from-slate-900 to-blue-900 py-12 text-white sm:py-16 md:py-20 lg:py-24 xl:py-28 2xl:py-32"
	>
		<div class="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
			<div class="mx-auto max-w-4xl space-y-8 text-center">
				<h2
					class="mb-4 text-2xl font-bold sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl"
				>
					The Job Market Reality Check
				</h2>
				<div
					class="grid grid-cols-1 gap-4 text-left sm:grid-cols-2 sm:gap-6 md:grid-cols-3 md:gap-8"
				>
					<Card class="border-white/20 bg-white/10 backdrop-blur-sm">
						<CardContent class="p-6">
							<Target class="mb-4 h-8 w-8 text-red-400" />
							<h3 class="mb-2 font-semibold">The Competition Problem</h3>
							<p class="text-sm text-gray-300">
								According to Austin Balcek's research, the job market has become incredibly
								competitive. Generic applications get lost in the noise.
							</p>
						</CardContent>
					</Card>

					<Card class="border-white/20 bg-white/10 backdrop-blur-sm">
						<CardContent class="p-6">
							<Clock class="mb-4 h-8 w-8 text-yellow-400" />
							<h3 class="mb-2 font-semibold">The Time Trap</h3>
							<p class="text-sm text-gray-300">
								Customizing resumes and cover letters for each application takes hours. Most job
								seekers give up or send generic applications.
							</p>
						</CardContent>
					</Card>

					<Card class="border-white/20 bg-white/10 backdrop-blur-sm">
						<CardContent class="p-6">
							<TrendingUp class="mb-4 h-8 w-8 text-green-400" />
							<h3 class="mb-2 font-semibold">The Solution</h3>
							<p class="text-sm text-gray-300">
								Automate the personalization process. Send 100 tailored applications in the time it
								used to take for 5.
							</p>
						</CardContent>
					</Card>
				</div>
			</div>
		</div>
	</section>

	<!-- Features Section -->
	<section class="py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 2xl:py-32" bind:this={statsRef}>
		<div class="container mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
			<div class="mb-16 text-center">
				<h2
					class="mb-4 text-2xl font-bold sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl"
				>
					Everything You Need to Land Your Dream Job
				</h2>
				<p
					class="text-muted-foreground mx-auto max-w-2xl text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl"
				>
					Connect your Google Sheets, create templates, and let our AI handle the rest
				</p>
			</div>

			<div class="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 md:grid-cols-3 md:gap-8">
				<Card class="stat-card">
					<CardContent class="p-6 text-center">
						<div
							class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100"
						>
							<FileText class="h-6 w-6 text-blue-600" />
						</div>
						<h3 class="mb-2 font-semibold">Smart Resume Builder</h3>
						<p class="text-muted-foreground text-sm">
							FlowCV-like editor with 14 customizable sections. Auto-reorder skills and experience
							based on job requirements.
						</p>
					</CardContent>
				</Card>

				<Card class="stat-card">
					<CardContent class="p-6 text-center">
						<div
							class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-green-100"
						>
							<Mail class="h-6 w-6 text-green-600" />
						</div>
						<h3 class="mb-2 font-semibold">Batch Email Campaigns</h3>
						<p class="text-muted-foreground text-sm">
							Create email templates with variables from your Google Sheets. Send personalized cold
							emails at scale.
						</p>
					</CardContent>
				</Card>

				<Card class="stat-card">
					<CardContent class="p-6 text-center">
						<div
							class="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100"
						>
							<TrendingUp class="h-6 w-6 text-purple-600" />
						</div>
						<h3 class="mb-2 font-semibold">Analytics Dashboard</h3>
						<p class="text-muted-foreground text-sm">
							Track delivery rates, response rates, and interview requests. Optimize your campaigns
							for better results.
						</p>
					</CardContent>
				</Card>
			</div>
		</div>
	</section>

	<!-- Pricing Calculator -->
	<PricingCalculator />

	<!-- Onboarding Flow Preview -->
	<OnboardingPreview />

	<!-- FAQ Section -->
	<FAQSection />

	<!-- CTA Section -->
	<section
		class="bg-linear-to-r from-blue-600 to-purple-600 py-12 text-white sm:py-16 md:py-20 lg:py-24 xl:py-28 2xl:py-32"
	>
		<div class="container mx-auto px-4 text-center sm:px-6 lg:px-8 xl:px-12 2xl:px-16">
			<h2
				class="mb-4 text-2xl font-bold sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl"
			>
				Join the Waitlist for Early Access
			</h2>
			<p
				class="mx-auto mb-8 max-w-2xl text-base opacity-90 sm:text-lg md:text-xl lg:text-xl xl:text-2xl"
			>
				Be among the first to access ResuMail and revolutionize your job search with AI-powered
				personalization
			</p>
			<div class="mx-auto flex max-w-md flex-col justify-center gap-4 sm:flex-row">
				<div class="flex-1 space-y-1">
					<Input
						type="email"
						value={ctaEmail}
						oninput={(e) => {
							ctaEmail = (e.target as HTMLInputElement).value;
							if (ctaError) ctaError = '';
						}}
						placeholder="Enter your email"
						class="bg-white text-black"
					/>
					{#if ctaError}
						<p class="text-xs text-red-300 sm:text-sm">{ctaError}</p>
					{/if}
				</div>
				<Button
					size="lg"
					onclick={handleCtaSubmit}
					disabled={ctaIsSubmitting || ctaCooldown > 0}
					variant="secondary"
				>
					{#if ctaIsSubmitting}
						Joining Waitlist...
					{:else if ctaCooldown > 0}
						Wait {ctaCooldown}s
					{:else}
						Join Waitlist
					{/if}
				</Button>
			</div>
		</div>
	</section>

	<!-- Footer -->
	<footer class="bg-slate-900 py-12 text-white">
		<div class="container mx-auto px-4">
			<div class="grid gap-8 md:grid-cols-4">
				<div>
					<h3 class="mb-4 font-semibold">Job Seeker Assistant</h3>
					<p class="text-sm text-gray-400">
						Automate your job search with AI-powered personalization
					</p>
				</div>
				<div>
					<h4 class="mb-4 font-semibold">Product</h4>
					<ul class="space-y-2 text-sm text-gray-400">
						<li><a href="/" class="hover:text-white">Features</a></li>
						<li><a href="/" class="hover:text-white">Pricing</a></li>
						<li><a href="/" class="hover:text-white">Templates</a></li>
					</ul>
				</div>
				<div>
					<h4 class="mb-4 font-semibold">Support</h4>
					<ul class="space-y-2 text-sm text-gray-400">
						<li><a href="/" class="hover:text-white">Help Center</a></li>
						<li><a href="/" class="hover:text-white">Contact</a></li>
						<li><a href="/" class="hover:text-white">Status</a></li>
					</ul>
				</div>
				<div>
					<h4 class="mb-4 font-semibold">Company</h4>
					<ul class="space-y-2 text-sm text-gray-400">
						<li><a href="/" class="hover:text-white">About</a></li>
						<li><a href="/" class="hover:text-white">Blog</a></li>
						<li><a href="/" class="hover:text-white">Privacy</a></li>
					</ul>
				</div>
			</div>
			<div class="mt-8 border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
				<p>&copy; 2024 Creato. All rights reserved.</p>
			</div>
		</div>
	</footer>
</div>
