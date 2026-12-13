/**
 * Verified property facts.
 *
 * Every value below was read from the supplied Google Maps listing or from the
 * property's own published website (address, hours, policies, venues and
 * spaces). Anything the sources did not state is deliberately absent rather
 * than invented. See CONTENT-SOURCES.md for the field-by-field trail.
 */

export const hotel = {
  name: 'Omni Atlanta Hotel at Centennial Park',
  shortName: 'Omni Atlanta',
  category: 'Hotel',
  listingCategory: '4-star hotel',
  brand: 'Omni Hotels & Resorts',
  address: {
    street: '190 Marietta St NW',
    city: 'Atlanta',
    region: 'GA',
    regionName: 'Georgia',
    postalCode: '30303',
    country: 'United States',
    what3wordsPlusCode: 'QJ53+5X Atlanta, Georgia',
  },
  phone: {
    display: '(404) 659-0000',
    href: 'tel:+14046590000',
  },
  groupSalesPhone: {
    display: '(404) 818-4320',
    href: 'tel:+14048184320',
  },
  email: {
    display: 'ATLCNNleads@omnihotels.com',
    /** Percent-encoded so the address survives every browser's mail handler. */
    href: 'mailto:ATLCNNleads%40omnihotels.com',
  },
  website: 'https://www.omnihotels.com/hotels/atlanta-centennial-park',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Omni+Atlanta+Hotel+at+Centennial+Park%2C+190+Marietta+St+NW%2C+Atlanta%2C+GA+30303',
  mapUrl:
    'https://www.google.com/maps/place/Omni+Atlanta+Hotel+at+Centennial+Park/@33.757912,-84.3950274,17z',
  /** Resolved from the supplied listing; single source for every map link. */
  coordinates: { lat: 33.757912, lng: -84.3950274 },
  checkIn: '4:00 PM',
  checkOut: '11:00 AM',
  guestRooms: '1,035 guest rooms and 32 suites',
  suites: 32,
  eventSpaceSqFt: '120,000',
  meetingRooms: 45,
  largestBallroomCapacity: '2,200',
  grandBallroomSqFt: '19,864',
  internationalBallroomSqFt: '14,196',
  atriumTerraceSqFt: '12,000',
  airportDistanceMiles: '12',
} as const

/** Room to midnight, described exactly as the property publishes it. */
export const dining = [
  {
    slug: 'new-south-kitchen',
    name: 'New South Kitchen',
    kind: 'Southern kitchen',
    blurb:
      'Comfort food prepared from scratch: interactive breakfast buffets, peach cobbler French toast, sweet tea fried chicken and smothered pork chops.',
    hours: [
      { label: 'Breakfast · Mon–Fri', value: '6:30 AM – 11 AM' },
      { label: 'Breakfast buffet · Sat–Sun', value: '6:30 AM – 12 PM' },
      { label: 'Lunch · Mon–Fri', value: '11 AM – 2 PM' },
      { label: 'Dinner · Mon–Sat', value: '5 PM – 10 PM' },
    ],
    image: 'new-south-kitchen',
    note: 'Closed for lunch on weekends and for dinner on Sundays.',
  },
  {
    slug: 'top-draft',
    name: 'Top Draft',
    kind: 'Sports bar',
    blurb:
      'A refined sports lounge on the lobby level of the South Tower, with an expansive terrace overlooking Centennial Olympic Park.',
    hours: [
      { label: 'Monday – Saturday', value: '11 AM – 1 AM' },
      { label: 'Sunday', value: '11 AM – Midnight' },
    ],
    image: 'top-draft',
    note: 'Kitchen service ends one hour before closing.',
  },
  {
    slug: 'vues-lobby-bar',
    name: 'Vues Lobby Bar',
    kind: 'Lobby bar',
    blurb:
      'Named for its views of Centennial Olympic Park. An expansive bourbon list, international wines, local beers, craft cocktails and globally-inspired bites.',
    hours: [
      { label: 'Friday – Saturday', value: '4 PM – Midnight' },
      { label: 'Sunday – Thursday', value: '4 PM – 10 PM' },
    ],
    image: 'vues-bar',
    note: null,
  },
  {
    slug: 'centennial-grounds',
    name: 'Centennial Grounds',
    kind: 'Coffee bar',
    blurb:
      'The hotel’s signature gourmet coffee bar in the lobby level of the South Tower: pastries, sandwiches, wine to go and locally sourced snacks.',
    hours: [{ label: 'Daily', value: '6 AM – Midnight' }],
    image: 'centennial-grounds',
    note: null,
  },
] as const

export const inRoomDining = {
  breakfast: { label: 'Breakfast', value: '6 AM – 11 AM daily' },
  dinner: { label: 'Dinner', value: '5 PM – 10 PM daily' },
  disclaimer: 'Hours subject to change.',
} as const

export const roomTypes = [
  {
    slug: 'deluxe',
    name: 'Deluxe Rooms',
    summary:
      'Well-appointed, spacious rooms offering views of downtown Atlanta and Centennial Olympic Park.',
    sleeps: 'Up to 4 guests',
    beds: 'One king bed or two double beds',
    image: 'guestroom-double-ferris',
  },
  {
    slug: 'park-view',
    name: 'Park View Rooms',
    summary:
      'A panoramic view over Centennial Olympic Park from the hotel’s south side.',
    sleeps: 'Up to 4 guests',
    beds: 'One king bed or two double beds',
    image: 'guestroom-king-atrium',
  },
  {
    slug: 'suites',
    name: 'Suites',
    summary:
      'One-, two- and three-bedroom suites with stylish décor, appointed living space and floor-to-ceiling windows.',
    sleeps: 'Up to 7 guests',
    beds: 'One, two or three bedrooms',
    image: 'guestroom-king-balcony',
  },
] as const

export const amenities = [
  {
    icon: 'waves',
    title: 'Outdoor heated pool',
    detail:
      'Pool and sun deck on the sixth floor of the North Tower, over the park and downtown skyline.',
  },
  {
    icon: 'dumbbell',
    title: '24-hour fitness centre',
    detail:
      'State-of-the-art equipment including Peloton bikes, reached directly from the hotel.',
  },
  {
    icon: 'utensils',
    title: 'Four dining destinations',
    detail: 'A scratch kitchen, sports bar, lobby bar and gourmet coffee bar.',
  },
  {
    icon: 'train-front',
    title: 'MARTA station adjacent',
    detail: 'Public rail access beside the hotel; 12 miles from Hartsfield-Jackson.',
  },
  {
    icon: 'dog',
    title: 'Pet-friendly',
    detail: 'Pets under 25 lbs are welcome under the property’s pet policy.',
  },
  {
    icon: 'briefcase-business',
    title: 'Business & event services',
    detail: '120,000 sq ft of function space with 45 meeting rooms on-site.',
  },
] as const

export const policies = [
  {
    title: 'Check-in',
    value: '4:00 PM',
    detail:
      'Guests must be 21 years of age to book a room, with photo ID required at check-in.',
  },
  {
    title: 'Check-out',
    value: '11:00 AM',
    detail: 'Luggage may be held with the Bell Desk ahead of check-in.',
  },
  {
    title: 'Parking',
    value: 'Valet only',
    detail:
      'Overnight $75. Day rates: 0–3 hours $35 · 3–6 hours $45 · 6+ hours $75. Bus and van parking is arranged in advance.',
  },
  {
    title: 'Pets',
    value: 'Under 25 lbs',
    detail:
      'A non-refundable cleaning fee of $100 applies per stay, per room, not per pet.',
  },
  {
    title: 'Airport transfer',
    value: '12 miles to ATL',
    detail:
      'MARTA runs to CNN/GWCC Station beside the hotel. Taxi, sedan and limousine services can be arranged through the concierge.',
  },
  {
    title: 'Pool & sun deck',
    value: 'North Tower, 6th floor',
    detail:
      'An outdoor heated pool and hot tub on the sixth floor, open to guests year-round.',
  },
] as const

export const meetingSpaces = [
  {
    name: 'Grand Ballroom',
    size: '19,864 sq ft',
    detail:
      'The largest of the hotel’s ballrooms, divisible into six rooms and seating up to 2,200 guests.',
    image: 'grand-ballroom',
  },
  {
    name: 'International Ballroom',
    size: '14,196 sq ft',
    detail: 'Divisible into six rooms for flexible programme layouts.',
    image: 'ballroom-rounds',
  },
  {
    name: 'Atrium Terrace',
    size: '12,000 sq ft',
    detail:
      'A glass-enclosed atrium beneath the hotel’s sculptural roof, an unusual setting for receptions and dinners.',
    image: 'atrium',
  },
  {
    name: 'Boardrooms & breakouts',
    size: 'Up to 45 rooms',
    detail:
      'Named rooms including Willow, Dogwood, Hazelnut and Maple for smaller meetings.',
    image: 'meeting-room',
  },
] as const

export const attractions = [
  { name: 'Centennial Olympic Park', walk: '1-minute walk', detail: '21 acres, Fountain of Rings and live events.' },
  { name: 'College Football Hall of Fame', walk: '2–3-minute walk', detail: 'Interactive exhibits and historic artefacts.' },
  { name: 'State Farm Arena', walk: 'Connected', detail: 'Direct indoor access from the hotel.' },
  { name: 'Georgia World Congress Center', walk: 'Connected', detail: 'Over 1.5 million sq ft of exhibition space.' },
  { name: 'Mercedes-Benz Stadium', walk: 'Across the street', detail: 'The closest hotel to the stadium.' },
  { name: 'Georgia Aquarium', walk: '~7-minute walk', detail: 'One of the largest aquariums in the world.' },
  { name: 'World of Coca-Cola', walk: '~8-minute walk', detail: 'Brand history and a tasting room.' },
  { name: 'SkyView Atlanta', walk: 'Nearby', detail: 'Ferris wheel views over downtown.' },
] as const

export const transitNotes = [
  { label: 'Hartsfield-Jackson (ATL)', value: 'Approx. 12 miles' },
  { label: 'MARTA', value: 'Station adjacent to the hotel' },
  { label: 'Amtrak', value: '3.5 miles' },
  { label: 'Atlanta Streetcar', value: '2.7-mile loop, 12 stops' },
] as const

export const sourceNotes = [
  {
    label: 'Google Maps business listing',
    detail: 'Name, category, address, telephone, check-in/out times, amenities and photographs.',
    href: 'https://maps.app.goo.gl/z1ssReuM2Jhz8WEp9',
  },
  {
    label: 'Property overview & accommodations',
    detail: 'Room counts, room types, restaurant descriptions and published policies.',
    href: 'https://www.omnihotels.com/hotels/atlanta-centennial-park/accommodations',
  },
  {
    label: 'Dining pages',
    detail: 'Venue names, kitchens, service style and published hours of operation.',
    href: 'https://www.omnihotels.com/hotels/atlanta-centennial-park/dining',
  },
  {
    label: 'Meetings & weddings',
    detail: 'Event space totals, ballroom sizes, room counts and capacities.',
    href: 'https://www.omnihotels.com/hotels/atlanta-centennial-park/meetings',
  },
  {
    label: 'Directions & parking',
    detail: 'Valet rates, driving directions, airport transfer options and transit distances.',
    href: 'https://www.omnihotels.com/hotels/atlanta-centennial-park/property-details/directions',
  },
] as const
