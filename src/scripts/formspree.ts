// Sends a form to Formspree with fetch, with a reCAPTCHA v3 token attached.
// The form needs `action` (the Formspree endpoint), `data-recaptcha-key`,
// a submit button and a `[data-status]` element for messages.

type Recaptcha = {
	ready(callback: () => void): void;
	execute(siteKey: string, options: { action: string }): Promise<string>;
};

let recaptcha: Promise<Recaptcha> | undefined;

// Loaded on first use so visitors who never touch a form don't contact Google
function loadRecaptcha(siteKey: string) {
	recaptcha ??= new Promise<Recaptcha>((resolve, reject) => {
		const script = document.createElement('script');
		script.src = `https://www.google.com/recaptcha/api.js?render=${siteKey}`;
		script.async = true;
		script.onload = () => {
			const { grecaptcha } = window as unknown as { grecaptcha: Recaptcha };
			grecaptcha.ready(() => resolve(grecaptcha));
		};
		script.onerror = () => {
			// Clear the failed load so the next submit can retry
			script.remove();
			recaptcha = undefined;
			reject(new Error('reCAPTCHA failed to load'));
		};
		document.head.append(script);
	});
	return recaptcha;
}

export function enhanceFormspreeForm(form: HTMLFormElement, successMessage: string) {
	const status = form.querySelector<HTMLElement>('[data-status]');
	const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
	const siteKey = form.dataset.recaptchaKey!;

	function showStatus(message: string, isError: boolean) {
		if (!status) return;
		status.textContent = message;
		status.classList.toggle('text-error', isError);
		status.classList.toggle('text-success', !isError);
		// Move focus to the message so keyboard and screen reader users hear the outcome
		status.focus();
	}

	form.addEventListener('focusin', () => loadRecaptcha(siteKey).catch(() => {}), { once: true });

	form.addEventListener('submit', async (event) => {
		event.preventDefault();
		form.setAttribute('aria-busy', 'true');
		if (button) button.disabled = true;
		if (status) {
			status.textContent = 'Sending…';
			status.classList.remove('text-error', 'text-success');
		}

		try {
			const grecaptcha = await loadRecaptcha(siteKey);
			const body = new FormData(form);
			// Formspree only reads the token from this exact field name
			body.set('g-recaptcha-response', await grecaptcha.execute(siteKey, { action: 'submit' }));

			const response = await fetch(form.action, {
				method: 'POST',
				body,
				headers: { Accept: 'application/json' },
			});

			if (response.ok) {
				form.reset();
				showStatus(successMessage, false);
			} else {
				const data = await response.json().catch(() => null);
				const message = data?.errors?.map((e: { message: string }) => e.message).join(', ');
				showStatus(message || 'Something went wrong. Please try again in a moment.', true);
			}
		} catch {
			showStatus('Could not send. Check your connection or ad blocker and try again.', true);
		} finally {
			form.removeAttribute('aria-busy');
			if (button) button.disabled = false;
		}
	});
}
