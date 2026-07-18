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

export const AREA_OPTIONS = [
  'Coeur d\'Alene',
  'Post Falls',
  'Hayden',
  'Rathdrum',
  'Spirit Lake',
  'Hauser',
  'Athol',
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

export const AREA_SLUGS = {
  'Coeur d\'Alene': 'coeur-dalene',
  'Post Falls': 'post-falls',
  'Hayden': 'hayden',
  'Rathdrum': 'rathdrum',
  'Spirit Lake': 'spirit-lake',
  'Hauser': 'hauser',
  'Athol': 'athol',
}

export const SEED_RENTALS = []
