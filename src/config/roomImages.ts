/**
 * ============================================================================
 * SAMCO RESIDENCY — ROOM IMAGES CONFIGURATION
 * ============================================================================
 * Replace any room's image URL below to update its photo across the entire site.
 */

export const roomImages = {
  // ₹999 / night — Non-AC Single Bed Room
  'non-ac-single':
    'https://github.com/rmccollage/samco-rooms-images/blob/main/WhatsApp%20Image%202026-11-30%20at%2010.13.06%20AM.jpeg?raw=true',

  // ₹1,500 / night — Non-AC Standard Room
  'non-ac-standard':
    'https://github.com/rmccollage/samco-rooms-images/blob/main/WhatsApp%20Image%202026-11-30%20at%2010.13.56%20AM.jpeg?raw=true',

  // ₹2,000 / night — Non-AC Deluxe Room
  'non-ac-deluxe':
    'https://github.com/rmccollage/samco-rooms-images/blob/main/WhatsApp%20Image%202026-11-30%20at%2010.15.40%20AM.jpeg?raw=true',

  // ₹3,000 / night — AC Deluxe Room
  'ac-deluxe':
    'https://github.com/rmccollage/samco-rooms-images/blob/main/WhatsApp%20Image%202026-11-30%20at%2010.17.16%20AM.jpeg?raw=true',

  // ₹3,500 / night — Two-Bedroom Family Suite
  'two-bedroom-family-suite':
    'https://github.com/rmccollage/samco-rooms-images/blob/main/WhatsApp%20Image%202026-11-30%20at%2010.20.11%20AM.jpeg?raw=true',

  // ₹3,600 / night — AC Single Bedroom with Balcony
  'ac-single-bedroom-balcony':
    'https://github.com/rmccollage/samco-rooms-images/blob/main/3600.jpeg?raw=true',

  // ₹5,000 / night — Non-AC Cottage
  'non-ac-cottage':
    'https://github.com/rmccollage/samco-rooms-images/blob/main/WhatsApp%20Image%202026-11-30%20at%2010.19.15%20AM.jpeg?raw=true',
} as const;

export type RoomImageKey = keyof typeof roomImages;
