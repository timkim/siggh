// All of the site's editable copy lives here.

export const site = {
	name: 'SIG USA',
	legalName: 'SIG GH, LLC',
	url: 'https://siggh.us',
	email: 'hello@siggh.us',
	description:
		'SIG USA is the U.S. team of Shanghai Industries Group. We manufacture board games, toys, wood and metal products, furniture, home goods and packaging for North American brands.'
};

export type ProductId =
	| 'board-games'
	| 'game-accessories'
	| 'toys'
	| 'wood'
	| 'metal'
	| 'furniture'
	| 'home-goods'
	| 'packaging';

export const products: { id: ProductId; name: string; detail: string }[] = [
	{
		id: 'board-games',
		name: 'Board games',
		detail: 'Complete production: cards, tokens, printing and the box they ship in.'
	},
	{
		id: 'game-accessories',
		name: 'Game accessories',
		detail: 'Dice, game mats, storage boxes and premium upgrades.'
	},
	{
		id: 'toys',
		name: 'Toys',
		detail: 'Durable toys, produced to international standards.'
	},
	{
		id: 'wood',
		name: 'Wood products',
		detail: 'Wood components and finished wood pieces.'
	},
	{
		id: 'metal',
		name: 'Metal fabrication',
		detail: 'Custom tins, cases and metal parts, with tooling made in house.'
	},
	{
		id: 'furniture',
		name: 'Furniture',
		detail: 'Upholstered and knock-down furniture.'
	},
	{
		id: 'home-goods',
		name: 'Home goods',
		detail: 'Household products and everyday essentials.'
	},
	{
		id: 'packaging',
		name: 'Printing and packaging',
		detail: 'Specialized printing, boxes and retail packaging.'
	}
];

export const steps = [
	{
		title: 'Tell us the idea',
		detail: 'A sketch, a spec sheet or a sentence is enough to start.'
	},
	{
		title: 'Talk to the U.S. team',
		detail: 'We reply within 1 to 2 business days and work through the details with you.'
	},
	{
		title: 'Approve a sample',
		detail: 'You see and handle the product before the full run.'
	},
	{
		title: 'We build and ship',
		detail: 'Your order runs in our network in China, Malaysia or Vietnam.'
	}
];

export const places = [
	{ name: 'China', role: 'Manufacturing' },
	{ name: 'Malaysia', role: 'Manufacturing' },
	{ name: 'Vietnam', role: 'Manufacturing' },
	{ name: 'USA', role: 'Product development, sales and customer service in Minneapolis' }
];

export const logoGroups = [
	{
		title: 'Standards and audits',
		logos: [
			{ file: 'amfori.svg', name: 'amfori' },
			{ file: 'fsc.svg', name: 'FSC' },
			{ file: 'gsv.svg', name: 'GSV' },
			{ file: 'higg.svg', name: 'Higg' },
			{ file: 'icti.svg', name: 'ICTI' },
			{ file: 'inspectorio.svg', name: 'Inspectorio' },
			{ file: 'iso.svg', name: 'ISO' },
			{ file: 'scan.jpg', name: 'SCAN' },
			{ file: 'smeta.svg', name: 'SMETA' }
		]
	},
	{
		title: 'Retail and brand programs',
		logos: [
			{ file: 'costco.svg', name: 'Costco' },
			{ file: 'disney.svg', name: 'Disney' },
			{ file: 'hasbro.svg', name: 'Hasbro' },
			{ file: 'target.svg', name: 'Target' },
			{ file: 'universal.svg', name: 'Universal' },
			{ file: 'walmart.svg', name: 'Walmart' }
		]
	}
];
