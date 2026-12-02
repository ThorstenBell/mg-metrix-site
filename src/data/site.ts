export const site = {
	name: 'MG Metrix',
	url: 'https://mgmetrix.com',
	title: 'MG Metrix: Branded training app for personal training businesses',
	description:
		'MG Metrix is a white-label training app for personal training businesses. Coaches programme and review sessions; clients log workouts on iOS, Android and the web.',
	publisher: { name: 'W3BL', url: 'https://w3bl.com' },
	themeColor: '#111214',
};

// The legal entity behind MG Metrix, used on the privacy and data deletion pages
export const company = {
	legalName: 'W3BL',
	address: 'Kolthofhorst 54, 7531 EP Enschede, the Netherlands',
	kvk: '98605003',
	vat: 'NL005342447B77',
	privacyEmail: 'privacy@w3bl.com',
};

// The demo and data deletion forms both post to this Formspree form
export const forms = {
	endpoint: 'https://formspree.io/f/maeedpyb',
	recaptchaSiteKey: '6LcZGhMuAAAAADCIX71opEYk0lWh3zvBt83u4k_4',
};

export const faqs = [
	{
		question: 'Does it work without a signal?',
		answer: 'Yes. Clients can log workouts offline and everything syncs once they reconnect.',
	},
	{
		question: 'Which languages are supported?',
		answer: 'English and Dutch.',
	},
	{
		question: 'Do my clients need to download an app?',
		answer: 'They can use the MG Metrix app on iPhone or Android, or simply sign in on the web at your own address.',
	},
	{
		question: "Is my business's data kept separate?",
		answer: 'Yes. Every business runs on its own database, and only people you invite can sign in.',
	},
	{
		question: 'How much does it cost?',
		answer: '€2.50 per active client per month, with coaches included. There is a €49 monthly minimum and a €199 one-time setup fee for your branding, app setup and custom domain. Prices exclude VAT.',
	},
	{
		question: 'How do we get started?',
		answer: "Book a demo. We'll walk you through the app and set up your business with your branding.",
	},
];
