export const STATUS_OPTIONS = [
  { value: 'researching', label: 'Researching', color: 'var(--blue)' },
  { value: 'inquired', label: 'Inquired', color: 'var(--warn)' },
  { value: 'toured', label: 'Toured', color: 'var(--warn)' },
  { value: 'applied', label: 'Applied', color: 'var(--green)' },
  { value: 'approved', label: 'Approved', color: 'var(--green-deep)' },
  { value: 'passed', label: 'Passed', color: 'var(--muted)' },
  { value: 'leased', label: 'Leased (Signed)', color: 'var(--green-deep)' },
  { value: 'lost', label: 'Lost / Rented to Other', color: 'var(--red)' },
]

export const NORTH_IDAHO_COUNTIES = {
  'Kootenai County': [
    'Coeur d\'Alene', 'Post Falls', 'Hayden', 'Rathdrum', 'Spirit Lake',
    'Athol', 'Dalton Gardens', 'Harrison', 'Huetter', 'Worley',
    'Bayview', 'Cataldo', 'Hauser',
  ],
  'Bonner County': [
    'Sandpoint', 'Priest River', 'Ponderay', 'Dover', 'Kootenai',
    'Oldtown', 'Hope', 'East Hope',
  ],
  'Boundary County': [
    'Bonners Ferry', 'Moyie Springs',
  ],
  'Benewah County': [
    'St. Maries', 'Plummer', 'Tensed',
  ],
  'Shoshone County': [
    'Wallace', 'Kellogg', 'Mullan', 'Osburn', 'Pinehurst',
    'Smelterville', 'Wardner',
  ],
}

export const COUNTY_OPTIONS = Object.keys(NORTH_IDAHO_COUNTIES)

// Flat list of every city, used for the Tracker's area filter
export const AREA_OPTIONS = [
  ...Object.values(NORTH_IDAHO_COUNTIES).flat(),
  'Other',
]

export const SEARCH_SITES = [
  {
    site: 'Zillow Rentals',
    urlFor: (area) => `https://www.zillow.com/${area}-id/rentals/`,
  },
  {
    site: 'Apartments.com',
    urlFor: (area) => `https://www.apartments.com/${area}-id/`,
  },
  {
    site: 'Rent.com',
    urlFor: (area) => `https://www.rent.com/idaho/${area}`,
  },
  {
    site: 'Craigslist (Spokane/CdA)',
    urlFor: () => `https://spokane.craigslist.org/search/apa`,
  },
  {
    site: 'Facebook Marketplace',
    urlFor: () => `https://www.facebook.com/marketplace/category/propertyrentals`,
  },
]

export const SEED_RENTALS = []
