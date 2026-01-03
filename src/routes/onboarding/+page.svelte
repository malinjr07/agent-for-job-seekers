<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import OnboardingWelcomeModal from '@components/layouts/onboarding-welcome-modal.svelte';
	import OnboardingEmailTemplateEditor from '@components/layouts/onboarding-email-template-editor.svelte';
	import OnboardingResumeEditor from '@components/layouts/onboarding-resume-editor.svelte';

	let step = $state(1);

	onMount(() => {
		// Check if onboarding is already completed
		const onboardingCompleted = localStorage.getItem('onboardingCompleted');
		if (onboardingCompleted) {
			goto('/dashboard');
		}
	});

	const handleNextStep = (): void => {
		step = step + 1;
	};

	const handleComplete = (): void => {
		localStorage.setItem('onboardingCompleted', 'true');
		goto('/dashboard');
	};

	const handleModalChange = (open: boolean) => {
		if (!open) {
			handleNextStep();
		}
	};
</script>

<div class="bg-background min-h-screen">
	{#if step === 1}
		<OnboardingWelcomeModal open={true} onOpenChange={handleModalChange} />
	{:else if step === 2}
		<OnboardingEmailTemplateEditor onComplete={handleNextStep} />
	{:else if step === 3}
		<OnboardingResumeEditor onComplete={handleComplete} />
	{/if}
</div>
