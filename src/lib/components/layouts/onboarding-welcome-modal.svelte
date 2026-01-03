<script lang="ts">
	import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@ui/dialog';
	import { Input } from '@ui/input';
	import { Button } from '@ui/button';
	import { Card, CardContent } from '@ui/card';
	import { gsap } from 'gsap';

	interface Props {
		open: boolean;
		onOpenChange: (open: boolean) => void;
	}

	let { open, onOpenChange }: Props = $props();

	let sheetUrl = $state('');
	let headers = $state<string[]>([]);
	let isValidating = $state(false);
	let modalRef = $state<HTMLDivElement>();

	$effect(() => {
		if (open && modalRef) {
			gsap.fromTo(
				modalRef,
				{ opacity: 0, scale: 0.9 },
				{ opacity: 1, scale: 1, duration: 0.5, ease: 'back.out' }
			);
		}
	});

	$effect(() => {
		if (headers.length > 0) {
			gsap.fromTo(
				'.header-item',
				{ opacity: 0, x: -20 },
				{ opacity: 1, x: 0, duration: 0.5, stagger: 0.1 }
			);
		}
	});

	const handleInputFocus = (): void => {
		gsap.to('.url-input', {
			boxShadow: '0 0 0 2px rgba(59, 130, 246, 0.5)',
			duration: 1,
			yoyo: true,
			repeat: 1
		});
	};

	const handleValidateUrl = (): void => {
		isValidating = true;
		// Simulate API call to validate Google Sheet URL
		setTimeout(() => {
			if (sheetUrl.includes('docs.google.com/spreadsheets')) {
				headers = ['company_name', 'job_title', 'hiring_manager', 'location'];
			} else {
				headers = [];
			}
			isValidating = false;
		}, 1000);
	};

	const handleConfirm = (): void => {
		if (!modalRef) return;
		gsap.to(modalRef, {
			opacity: 0,
			y: 20,
			duration: 0.5,
			onComplete: () => onOpenChange(false)
		});
	};
</script>

<Dialog {open} {onOpenChange}>
	<DialogContent class="sm:max-w-106.25" bind:ref={modalRef}>
		<DialogHeader>
			<DialogTitle>Welcome!</DialogTitle>
		</DialogHeader>
		<div class="grid gap-4 py-4">
			<div class="text-muted-foreground text-sm">
				Let's get started by connecting your Google Sheet with job data.
			</div>
			<div class="grid grid-cols-4 items-center gap-4">
				<Input
					class="url-input col-span-4"
					placeholder="Paste your public Google Sheet URL"
					value={sheetUrl}
					oninput={(e) => (sheetUrl = (e.target as HTMLInputElement).value)}
					onfocus={handleInputFocus}
				/>
				<Button class="col-span-4" onclick={handleValidateUrl} disabled={isValidating || !sheetUrl}>
					{isValidating ? 'Validating...' : 'Validate URL'}
				</Button>
			</div>
			{#if headers.length > 0}
				<Card>
					<CardContent class="p-4">
						<h3 class="mb-2 font-semibold">Detected Headers:</h3>
						<ul class="list-inside list-disc space-y-1">
							{#each headers as header, index}
								<li class="header-item text-sm">{header}</li>
							{/each}
						</ul>
						<Button class="mt-4 w-full" onclick={handleConfirm} disabled={isValidating}>
							Confirm & Continue
						</Button>
					</CardContent>
				</Card>
			{/if}
		</div>
	</DialogContent>
</Dialog>
