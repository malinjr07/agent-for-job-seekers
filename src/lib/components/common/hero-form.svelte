<script lang="ts">
	import { Button } from '@ui/button';
	import { Input } from '@ui/input';
	import { ArrowRight } from '@lucide/svelte';
	import { addToWaitlist } from '@services/waitlist';
	import { toast } from 'svelte-sonner';

	let email = $state('');
	let error = $state('');
	let isSubmitting = $state(false);
	let cooldown = $state(0);

	$effect(() => {
		if (cooldown > 0) {
			const timer = setTimeout(() => (cooldown = cooldown - 1), 1000);
			return () => clearTimeout(timer);
		}
	});

	const validateEmail = (email: string): boolean => {
		const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		return re.test(email);
	};

	const handleSubmit = async (): Promise<void> => {
		error = '';
		isSubmitting = true;

		try {
			if (!email) {
				error = 'Email is required';
				return;
			}

			if (!validateEmail(email)) {
				error = 'Please enter a valid email address';
				return;
			}

			if (cooldown > 0) {
				error = `Please wait ${cooldown} seconds before submitting again.`;
				return;
			}

			// Check localStorage for recent submission
			const lastSubmission = localStorage.getItem('waitlist_last_submission');
			if (lastSubmission && Date.now() - parseInt(lastSubmission) < 60000) {
				error = 'Please wait before submitting again.';
				return;
			}

			const result = await addToWaitlist(email);

			if (result.success) {
				toast.success("Successfully joined the waitlist! We'll notify you when we launch.");
				email = '';
				localStorage.setItem('waitlist_last_submission', Date.now().toString());
				cooldown = 60;
			} else {
				error = result.message;
			}
		} catch (err) {
			console.error('Error during form submission:', err);
			error = 'An error occurred. Please try again.';
		} finally {
			isSubmitting = false;
		}
	};

	const handleInput = (e: Event) => {
		const target = e.target as HTMLInputElement;
		email = target.value;
		if (error) error = '';
	};
</script>

<div class="flex max-w-md flex-col gap-3 sm:flex-row sm:gap-4 lg:max-w-lg xl:max-w-xl">
	<div class="flex-1 space-y-1">
		<Input
			type="email"
			value={email}
			oninput={handleInput}
			placeholder="Enter your email to join waitlist"
			class="w-full text-sm sm:text-base {error ? 'border-red-500' : ''}"
		/>
		{#if error}
			<p class="text-xs text-red-500 sm:text-sm">{error}</p>
		{/if}
	</div>
	<Button
		size="lg"
		onclick={handleSubmit}
		disabled={isSubmitting || cooldown > 0}
		class="bg-blue-600 px-6 text-sm hover:bg-blue-700 disabled:opacity-70 sm:px-8 sm:text-base lg:text-lg"
	>
		{#if isSubmitting}
			Joining Waitlist...
		{:else if cooldown > 0}
			Wait {cooldown}s
		{:else}
			Join Waitlist
		{/if}
		{#if !isSubmitting && cooldown === 0}
			<ArrowRight class="ml-2 h-4 w-4" />
		{/if}
	</Button>
</div>
