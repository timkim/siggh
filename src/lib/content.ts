// All of the site's editable copy lives here.

export const site = {
	name: 'SIG Global',
	tagline: 'Your on-demand global manufacturing partner since 1997.',
	legalName: 'SIG GH, LLC',
	url: 'https://siggh.us',
	email: 'hello@siggh.us',
	description:
		'Your on-demand global manufacturing partner since 1997. SIG Global makes board games, toys, wood and metal products, furniture, home goods and packaging in China, Vietnam and Malaysia.'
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
		detail: 'Your order runs in our network in China, Vietnam or Malaysia.'
	}
];

export const strengths = [
	{
		name: 'Engineering support',
		detail: 'We help turn your idea into a product that’s ready to make.'
	},
	{
		name: 'Sourcing',
		detail: 'We find the materials and parts your product needs.'
	},
	{
		name: 'Quality assurance',
		detail: 'We hold production to the sample you approved.'
	},
	{
		name: 'Competitive pricing',
		detail: 'We work with you on materials and quantities to reach your target price.'
	},
	{
		name: 'On-time delivery',
		detail: 'We plan production around the date you need it.'
	}
];

export const places: { role: string; names: string[]; detail?: string }[] = [
	{ role: 'Where we manufacture', names: ['China', 'Vietnam', 'Malaysia'] },
	{
		role: 'Where our U.S. team is',
		names: ['San Francisco'],
		detail: 'Product development, sales and customer service'
	}
];

// Copied word for word from the previous siggh.us.
export const testimonials = [
	{
		quote:
			'Partnering with SIG transformed our business. Their streamlined manufacturing processes and global production capabilities allowed us to scale quickly while I truly enjoyed working alongside with you all through these past years. It has been a pleasure. I am happy to have come to know you not just as business partners, but also as friends.',
		name: 'Dan',
		company: 'Funko'
	},
	{
		quote:
			'We are quite impressed with the quality of work and the diligence the team has applied to building samples.',
		name: 'Stacia P.',
		company: 'Hoopla Consulting'
	},
	{
		quote:
			'We have had the pleasure of working with Shanghai Industries Group for the past 25 years, and their commitment to quality and customer satisfaction has been outstanding. Their team consistently goes above and beyond to deliver products that meet our high standards, and their attention to detail is unmatched. Not only do they offer top-notch products, but their production timelines are reliable, and they are always willing to accommodate our specific needs, whether it’s a custom order or last-minute adjustments.',
		name: 'James Marks',
		company: 'Bird-X, Inc.'
	},
	{
		quote:
			'Thank you, I appreciate the team so much. You all put in so much work and time into my projects, and it really means a lot to me … I wasn’t expecting such a rush after the holidays.',
		name: 'Cassandra WK.',
		company: 'Ravensburger North America, Inc.'
	},
	{
		quote:
			'Our partnership with SIG has been transformative for our purchasing processes. Their expertise in 6S lean systems and continuous improvement elevated our processes to a new level of efficiency.',
		name: 'Mike D.',
		company: 'Ashley Furniture'
	},
	{
		quote:
			'Thanks to you and the entire team at SIG as you all have been extremely helpful throughout the process, from product development through to shipping. We look forward to working with you on future projects.',
		name: 'Tom M.',
		company: 'Re-marks, Inc.'
	},
	{
		quote:
			'Thank you for your professionalism. We feel confident that we have product that we are proud to share with our customers.',
		name: 'Derek T.',
		company: 'ComforTek Seating'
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
