// One place for business facts. Anything null is not shown on the site until Jake fills it in.
export const site = {
  name: 'Scituate Electrical',
  url: 'https://scituate-electrical.vercel.app',
  title: 'Electrician in Scituate, MA | Scituate Electrical',
  description:
    'Electrician based in Scituate, MA. Panel upgrades, standby generators, EV chargers, old-house rewiring, lighting, and repairs across the South Shore.',
  town: 'Scituate',
  state: 'MA',
  zip: '02066',
  // TODO(Jake): fill these in. Null = hidden on the site.
  phone: null as string | null, // e.g. '(781) 555-0100'
  phoneHref: null as string | null, // e.g. 'tel:+17815550100'
  email: null as string | null,
  license: null as string | null, // Massachusetts electrician license number
  // Where the estimate form posts (Formspree, Web3Forms, etc.). Null = form shows "call or email" instead.
  formEndpoint: null as string | null,
  villages: ['Scituate Harbor', 'North Scituate', 'Greenbush', 'Egypt', 'Minot', 'Humarock', 'Sand Hills', 'Shore Acres'],
  towns: ['Cohasset', 'Hingham', 'Hull', 'Norwell', 'Marshfield', 'Hanover', 'Pembroke', 'Duxbury', 'Weymouth', 'Rockland'],
};
