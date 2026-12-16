export type Category = 
  | 'Attraction'
  | 'Temple / Culture'
  | 'Beach'
  | 'Food / Restaurant'
  | 'Café / Coffee'
  | 'Dessert'
  | 'Cocktail Bar'
  | 'Nightlife'
  | 'Shopping'
  | 'Market'
  | 'Photo / Camera Shopping'
  | 'Museum / Immersive Experience'
  | 'Transport Hub'
  | 'Hotel';

export type VerificationStatus =
  | 'verified'
  | 'needs_verification'
  | 'identity_unclear'
  | 'temporarily_closed'
  | 'opening_status_unknown'
  | 'wishlist';

export type Priority =
  | 'must_visit'
  | 'high_priority'
  | 'nice_to_have'
  | 'optional'
  | 'wishlist'
  | 'skip';

export type City = 'Bangkok' | 'Pattaya' | 'Bang Saen' | 'Si Racha' | 'Ang Sila';

export type GeographicCluster =
  | 'Historic Riverside & Temples'
  | 'Chinatown & Song Wat Heritage'
  | 'Central Shopping & Siam'
  | 'Sukhumvit Lifestyle & Cocktails'
  | 'Ari & Northern Bangkok'
  | 'Western Bangkok & Thonburi'
  | 'Pattaya Coast & Bay'
  | 'Bang Saen & Ang Sila Heritage'
  | 'Si Racha & Coastal Excursion';

export interface Destination {
  id: string;
  name: string;
  category: Category;
  city: City;
  neighborhood: string;
  address: string;
  coordinates: [number, number]; // [lat, lng]
  mapLink: string;
  description: string;
  heroImage: string;
  galleryImages: string[];
  operatingHours: string;
  priceEstimate: string;
  priceTHB: number;
  source: string;
  verificationStatus: VerificationStatus;
  verificationNote?: string;
  lastCheckedDate: string;
  personalNotes: string;
  itineraryDay?: number;
  priority: Priority;
  visited: boolean;
  signatureDishes?: string[];
  cocktailStyle?: string;
  reservationRequired?: boolean;
  dressCode?: string;
  estimatedDurationMinutes: number;
  tags: string[];
  cluster: GeographicCluster;
  userRating?: number;
  userPhotos?: string[];
  userReview?: string;
}

export interface Activity {
  id: string;
  dayNumber: number;
  timeSlot: 'Morning' | 'Afternoon' | 'Evening' | 'Night' | 'Flexible';
  startTime?: string;
  endTime?: string;
  durationMinutes: number;
  destinationId?: string;
  title: string;
  venueName: string;
  description: string;
  category: Category;
  location: string;
  priority: Priority;
  estimatedCostTHB: number;
  actualCostTHB?: number;
  travelTimeMinutes: number;
  transportMethod: string;
  personalNotes: string;
  reservationRequired: boolean;
  reservationStatus?: 'not_needed' | 'required_pending' | 'reserved';
  completed: boolean;
  isOptional: boolean;
}

export interface DayPlan {
  dayNumber: number;
  title: string;
  subtitle: string;
  dateOffset: number; // day index 0..6
  theme: string;
  clusterName: string;
  accommodationLocation: string;
  activities: Activity[];
  fatigueScore: 'Relaxed' | 'Moderate' | 'Intense';
  warnings: string[];
  luggageStrategy?: string;
  heroImage: string;
  editorialIntro: string;
}

export interface Accommodation {
  id: string;
  city: City;
  neighborhood: string;
  hotelName: string;
  checkInDate?: string;
  checkOutDate?: string;
  nights: number;
  dayNumbers: number[];
  pricePerNightTHB: number;
  totalCostTHB: number;
  rating: number;
  transportAccess: string;
  cancellationPolicy: string;
  roomType: string;
  bookingStatus: 'shortlisted' | 'inquired' | 'booked';
  bookingReference?: string;
  heroImage: string;
  notes: string;
  luggageStorageConfirmed: boolean;
  luggageStorageDetails: string;
}

export interface TransportOption {
  id: string;
  route: string;
  from: string;
  to: string;
  mode: 'bts_mrt' | 'bus' | 'minivan' | 'private_taxi' | 'grab_bolt' | 'songthaew' | 'ferry' | 'scooter';
  modeLabel: string;
  costPerPersonTHB: number;
  costPerVehicleTHB: number;
  durationMinutes: number;
  luggageCapacity: string;
  convenienceRating: number; // 1 to 5
  bookingLink?: string;
  notes: string;
  lastVerifiedDate: string;
  isRecommended?: boolean;
}

export interface ScooterRental {
  id: string;
  city: 'Pattaya' | 'Bang Saen' | 'Si Racha';
  companyName: string;
  model: string;
  engineCC: number;
  dailyRateTHB: number;
  fuelEstimateTHB: number;
  depositTHB: number;
  helmetsIncluded: boolean;
  damagePolicy: string;
  insuranceCovered: boolean;
  licenceRequirements: string;
  idpRequired: boolean;
  recommended: boolean;
  notes: string;
}

export type ExpenseCategory =
  | 'Flights'
  | 'Hotels'
  | 'Long-distance Transport'
  | 'Local Transport'
  | 'Scooter Rentals'
  | 'Fuel'
  | 'Food'
  | 'Cafés'
  | 'Cocktails & Nightlife'
  | 'Shopping & Souvenirs'
  | 'Attractions & Temples'
  | 'Tickets & Activities'
  | 'Island Excursions'
  | 'Insurance'
  | 'Miscellaneous';

export interface BudgetItem {
  id: string;
  category: ExpenseCategory;
  title: string;
  payer: 'Both' | 'Traveller 1' | 'Traveller 2';
  plannedCostTHB: number;
  actualCostTHB: number;
  dayNumber?: number;
  notes: string;
  paid: boolean;
}

export interface ChecklistItem {
  id: string;
  section: 'Flights' | 'Documents' | 'Accommodation' | 'Transport' | 'Activities' | 'Essentials' | 'Custom';
  title: string;
  description: string;
  completed: boolean;
  priority: 'must' | 'recommended' | 'optional';
  dueDate?: string;
  notes?: string;
}

export interface JournalEntry {
  id: string;
  dayNumber?: number;
  date: string;
  title: string;
  location: string;
  content: string;
  photoUrls: string[];
  rating: number; // 1-5
  highlights: string[];
  expensesTHB?: number;
  mood: 'Inspired' | 'Relaxed' | 'Adventurous' | 'Culinary Bliss' | 'Sunset Chill';
}

export interface LuggageOption {
  id: string;
  title: string;
  description: string;
  timeImpact: string;
  costTHB: number;
  pros: string[];
  cons: string[];
  recommended: boolean;
}

export interface TripState {
  tripTitle: string;
  subtitle: string;
  tagline: string;
  startDate: string; // e.g. "2025-03-01"
  travellers: number;
  travellerNames: [string, string];
  thbToInrRate: number; // e.g. 2.45
  destinations: Destination[];
  dayPlans: DayPlan[];
  accommodations: Accommodation[];
  transports: TransportOption[];
  scooters: ScooterRental[];
  budgetItems: BudgetItem[];
  checklist: ChecklistItem[];
  journalEntries: JournalEntry[];
  luggageOptions: LuggageOption[];
  selectedLuggageOption: string;
  customNotes: Record<string, string>;
}
