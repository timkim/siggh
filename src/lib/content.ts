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

type Photo = { file: string; alt: string; caption: string; width: number; height: number };

export const productPhotos: (Photo & { class: string })[] = [
	{
		file: 'sofa.webp',
		alt: 'Brown fabric sectional sofa with a wood coffee table in a bright living room',
		caption: 'Upholstered sectional',
		width: 1600,
		height: 849,
		class: 'lg:col-span-8'
	},
	{
		file: 'games-showroom.webp',
		alt: 'Shelves of board games and toys under an SIG sign',
		caption: 'Games in an SIG showroom',
		width: 836,
		height: 644,
		class: 'lg:col-span-4'
	},
	{
		file: 'outdoor-dining.webp',
		alt: 'Round black metal dining table and six chairs on a stone patio',
		caption: 'Outdoor dining set',
		width: 1100,
		height: 785,
		class: 'lg:col-span-5'
	},
	{
		file: 'furniture-mechanism.webp',
		alt: 'Black steel furniture mechanism laid out on a wood board',
		caption: 'Steel furniture mechanism',
		width: 750,
		height: 465,
		class: 'lg:col-span-4'
	},
	{
		file: 'home-decor.webp',
		alt: 'Round sunburst mirrors above bronze chests in a hallway',
		caption: 'Mirrors and accent chests',
		width: 538,
		height: 538,
		class: 'lg:col-span-3'
	}
];

export const factoryPhotos: Photo[] = [
	{
		file: 'metal-stamping.webp',
		alt: 'Coil-fed metal presses on a factory floor',
		caption: 'Metal stamping',
		width: 750,
		height: 562
	},
	{
		file: 'metalworking.webp',
		alt: 'Workers at rows of metalworking machines',
		caption: 'Metalworking',
		width: 750,
		height: 562
	},
	{
		file: 'plastics-molding.webp',
		alt: 'Row of plastics molding machines with bins of finished parts',
		caption: 'Plastics molding',
		width: 1000,
		height: 563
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

export const places: { role: string; names: string[]; detail?: string }[] = [
	{ role: 'Where we manufacture', names: ['China', 'Malaysia', 'Vietnam'] },
	{
		role: 'Where our U.S. team is',
		names: ['Minneapolis'],
		detail: 'Product development, sales and customer service'
	}
];

// Logo files are trimmed to their artwork. Sizes here balance how large each one looks.
export const logoGroups = [
	{
		title: 'Standards and audits',
		span: 'lg:col-span-3',
		columns: 'grid-cols-3',
		logos: [
			{ file: 'amfori.svg', name: 'amfori', width: 121, height: 36 },
			{ file: 'fsc.svg', name: 'FSC', width: 55, height: 66 },
			{ file: 'gsv.svg', name: 'GSV', width: 66, height: 66 },
			{ file: 'higg.svg', name: 'Higg', width: 95, height: 46 },
			{ file: 'icti.svg', name: 'ICTI', width: 114, height: 39 },
			{ file: 'inspectorio.svg', name: 'Inspectorio', width: 124, height: 20 },
			{ file: 'iso.svg', name: 'ISO', width: 96, height: 46 },
			{ file: 'scan.jpg', name: 'SCAN', width: 66, height: 66 },
			{ file: 'smeta.svg', name: 'SMETA', width: 118, height: 37 }
		]
	},
	{
		title: 'Retail and brand programs',
		span: 'lg:col-span-2',
		columns: 'grid-cols-3 lg:grid-cols-2',
		logos: [
			{ file: 'costco.svg', name: 'Costco', width: 124, height: 34 },
			{ file: 'disney.svg', name: 'Disney', width: 94, height: 47 },
			{ file: 'hasbro.svg', name: 'Hasbro', width: 62, height: 66 },
			{ file: 'target.svg', name: 'Target', width: 52, height: 66 },
			{ file: 'universal.svg', name: 'Universal', width: 92, height: 48 },
			{ file: 'walmart.svg', name: 'Walmart', width: 124, height: 30 }
		]
	}
];
