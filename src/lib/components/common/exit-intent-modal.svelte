<script lang="ts">
	import { onMount, onDestroy } from 'svelte';
	import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@ui/dialog';
	import { Button } from '@ui/button';
	import { Input } from '@ui/input';
	import Download from '@lucide/svelte/icons/download';
	import X from '@lucide/svelte/icons/x';

	let isOpen = $state(false);
	let email = $state('');
	let timeoutId: ReturnType<typeof setTimeout>;

	const handleMouseLeave = (e: MouseEvent): void => {
		if (e.clientY <= 0) {
			timeoutId = setTimeout(() => {
				isOpen = true;
			}, 100);
		}
	};

	const handleMouseEnter = (): void => {
		clearTimeout(timeoutId);
	};

	onMount(() => {
		document.addEventListener('mouseleave', handleMouseLeave);
		document.addEventListener('mouseenter', handleMouseEnter);
	});

	onDestroy(() => {
		document.removeEventListener('mouseleave', handleMouseLeave);
		document.removeEventListener('mouseenter', handleMouseEnter);
		clearTimeout(timeoutId);
	});

	const handleSubmit = (e: Event): void => {
		e.preventDefault();
		// Handle email submission
		console.log('Email submitted:', email);
		isOpen = false;
	};

	const handleOpenChange = (open: boolean) => {
		isOpen = open;
	};
</script>

<Dialog open={isOpen} onOpenChange={handleOpenChange}>
	<DialogContent class="sm:max-w-md">
		<DialogHeader>
			<DialogTitle class="flex items-center gap-2">
				<Download class="h-5 w-5 text-blue-600" />
				Wait! Get Your Free Job Search Checklist
			</DialogTitle>
		</DialogHeader>
		<div class="space-y-4">
			<p class="text-muted-foreground">
				Before you go, grab our proven checklist that helped 10,000+ job seekers land interviews 3x
				faster.
			</p>
			<form onsubmit={handleSubmit} class="space-y-3">
				<Input
					type="email"
					placeholder="Enter your email"
					value={email}
					oninput={(e) => (email = (e.target as HTMLInputElement).value)}
					required
				/>
				<div class="flex gap-2">
					<Button type="submit" class="flex-1">Send Me The Checklist</Button>
					<Button type="button" variant="outline" onclick={() => (isOpen = false)}>
						<X class="h-4 w-4" />
					</Button>
				</div>
			</form>
			<p class="text-muted-foreground text-xs">No spam. Unsubscribe anytime.</p>
		</div>
	</DialogContent>
</Dialog>
