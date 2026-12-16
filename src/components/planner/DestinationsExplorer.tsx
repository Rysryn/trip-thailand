import React, { useState } from 'react';
import { useTrip } from '../../context/TripContext';
import { Destination, Category, City, VerificationStatus, Priority, GeographicCluster } from '../../types';
import { 
  Search, 
  Plus, 
  Filter, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  DollarSign, 
  MapPin, 
  ExternalLink,
  Edit2,
  Trash2,
  Sparkles,
  Info
} from 'lucide-react';

export const DestinationsExplorer: React.FC = () => {
  const { 
    destinations, 
    addDestination, 
    updateDestination, 
    deleteDestination, 
    toggleDestinationVisited,
    formatDualCurrency 
  } = useTrip();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState<City | 'All'>('All');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedVerification, setSelectedVerification] = useState<VerificationStatus | 'All'>('All');
  const [editingDest, setEditingDest] = useState<Destination | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // New Destination Form State
  const [newDest, setNewDest] = useState<Partial<Destination>>({
    name: '',
    category: 'Food / Restaurant',
    city: 'Bangkok',
    neighborhood: '',
    address: '',
    coordinates: [13.74, 100.52],
    mapLink: '',
    description: '',
    heroImage: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80',
    galleryImages: [],
    operatingHours: '10:00 – 22:00',
    priceEstimate: '200 – 400 THB',
    priceTHB: 300,
    source: 'Traveller Planning Entry',
    verificationStatus: 'needs_verification',
    lastCheckedDate: new Date().toISOString().split('T')[0],
    personalNotes: '',
    priority: 'high_priority',
    visited: false,
    estimatedDurationMinutes: 60,
    tags: ['Custom'],
    cluster: 'Central Shopping & Siam'
  });

  // Filtered List
  const filtered = destinations.filter(d => {
    const matchSearch = d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        d.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        d.neighborhood.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCity = selectedCity === 'All' || d.city === selectedCity;
    const matchCat = selectedCategory === 'All' || d.category === selectedCategory;
    const matchVerif = selectedVerification === 'All' || d.verificationStatus === selectedVerification;
    return matchSearch && matchCity && matchCat && matchVerif;
  });

  const handleSaveNewDestination = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDest.name) return;

    const created: Destination = {
      id: `dest-${Date.now()}`,
      name: newDest.name || 'Unnamed Venue',
      category: newDest.category as Category || 'Attraction',
      city: newDest.city as City || 'Bangkok',
      neighborhood: newDest.neighborhood || newDest.city || 'Bangkok',
      address: newDest.address || 'Bangkok, Thailand',
      coordinates: newDest.coordinates || [13.75, 100.50],
      mapLink: newDest.mapLink || `https://maps.google.com/?q=${encodeURIComponent(newDest.name || '')}`,
      description: newDest.description || 'Custom saved destination.',
      heroImage: newDest.heroImage || 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80',
      galleryImages: [],
      operatingHours: newDest.operatingHours || 'Flexible',
      priceEstimate: newDest.priceEstimate || '฿200',
      priceTHB: Number(newDest.priceTHB) || 200,
      source: 'User Entry',
      verificationStatus: newDest.verificationStatus as VerificationStatus || 'needs_verification',
      verificationNote: newDest.verificationNote,
      lastCheckedDate: new Date().toISOString().split('T')[0],
      personalNotes: newDest.personalNotes || '',
      priority: newDest.priority as Priority || 'high_priority',
      visited: false,
      estimatedDurationMinutes: Number(newDest.estimatedDurationMinutes) || 60,
      tags: newDest.tags || ['Custom'],
      cluster: newDest.cluster as GeographicCluster || 'Central Shopping & Siam'
    };

    addDestination(created);
    setIsAddModalOpen(false);
    setNewDest({
      name: '',
      category: 'Food / Restaurant',
      city: 'Bangkok',
      priceTHB: 300,
      verificationStatus: 'needs_verification'
    });
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-ink-200">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink-900">
            Places ({destinations.length})
          </h2>
          <p className="text-sm text-ink-600 mt-0.5">
            Every saved place, with hours, prices and whether it has been checked.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="btn btn-primary self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> Add a place
        </button>
      </div>

      {/* Search and Filters */}
      <div className="p-4 rounded-lg bg-white border border-ink-200 space-y-3">
        <div className="relative">
          <Search className="w-4 h-4 text-ink-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search destination, restaurant, neighborhood, or keywords (e.g. crab, gin, temple)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 text-sm rounded-lg border border-ink-200 bg-chalk-50 text-ink-800 focus:ring-2 focus:ring-ink-900"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
          {/* City Filter */}
          <div>
            <label className="field-label">Region</label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value as City | 'All')}
              className="field"
            >
              <option value="All">All Regions</option>
              <option value="Bangkok">Bangkok</option>
              <option value="Pattaya">Pattaya</option>
              <option value="Bang Saen">Bang Saen</option>
              <option value="Si Racha">Si Racha</option>
              <option value="Ang Sila">Ang Sila</option>
            </select>
          </div>

          {/* Category Filter */}
          <div>
            <label className="field-label">Category</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as Category | 'All')}
              className="field"
            >
              <option value="All">All Categories</option>
              <option value="Temple / Culture">Temples & Culture</option>
              <option value="Food / Restaurant">Restaurants & Street Food</option>
              <option value="Cocktail Bar">Cocktail Bars</option>
              <option value="Café / Coffee">Specialty Cafes</option>
              <option value="Dessert">Dessert Destinations</option>
              <option value="Shopping">Shopping & Malls</option>
              <option value="Market">Markets & Bazaars</option>
              <option value="Photo / Camera Shopping">Camera Stores</option>
              <option value="Beach">Beaches & Coastal</option>
              <option value="Museum / Immersive Experience">Museums & Immersive</option>
            </select>
          </div>

          {/* Verification Status Filter */}
          <div>
            <label className="field-label">Verification</label>
            <select
              value={selectedVerification}
              onChange={(e) => setSelectedVerification(e.target.value as VerificationStatus | 'All')}
              className="field"
            >
              <option value="All">All Statuses</option>
              <option value="verified">Verified Official</option>
              <option value="needs_verification">Needs Verification</option>
              <option value="identity_unclear">Identity Unclear</option>
              <option value="temporarily_closed">Temporarily Closed / Reported</option>
              <option value="wishlist">Wishlist</option>
            </select>
          </div>
        </div>
      </div>

      {/* Destination Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((dest) => (
          <div
            key={dest.id}
            className="rounded-lg overflow-hidden border border-ink-200 bg-white hover: transition-shadow flex flex-col justify-between"
          >
            {/* Hero Image */}
            <div className="relative h-44 overflow-hidden bg-ink-900">
              <img
                src={dest.heroImage}
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              
              <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                <span className="px-2 py-0.5 rounded-full bg-ink-900/80 backdrop-blur-sm text-white text-sm font-semibold">
                  {dest.category}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-black/60 text-chalk-200 text-sm">
                  {dest.city}
                </span>
              </div>

              <button
                onClick={() => toggleDestinationVisited(dest.id)}
                className={`absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-sm font-bold backdrop-blur-sm transition-all ${
                  dest.visited
                    ? 'bg-ink-900 text-white'
                    : 'bg-white/80 hover:bg-white text-ink-800'
                }`}
              >
                {dest.visited ? '✓ Visited' : 'Mark Visited'}
              </button>

              <div className="absolute bottom-2 left-3 right-3 text-white">
                <h3 className="font-display font-semibold text-xl leading-tight drop-">
                  {dest.name}
                </h3>
                <span className="text-sm text-chalk-200">{dest.neighborhood}</span>
              </div>
            </div>

            {/* Body */}
            <div className="p-4 space-y-3 text-sm text-ink-700 flex-1 flex flex-col justify-between">
              {/* Verification Status Pill */}
              <div className="flex items-center justify-between text-sm pb-2 border-b border-chalk-200">
                <div className="flex items-center gap-1.5 font-medium">
                  {dest.verificationStatus === 'verified' ? (
                    <span className="flex items-center gap-1 text-ink-900">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-ink-900">
                      <AlertTriangle className="w-3.5 h-3.5" /> {dest.verificationStatus.replace('_', ' ')}
                    </span>
                  )}
                </div>
                <span className="text-ink-600 text-sm">
                  Est. {formatDualCurrency(dest.priceTHB).thb}
                </span>
              </div>

              {dest.verificationNote && (
                <div className="p-2 rounded bg-saffron-50 border-l-2 border-saffron-500 text-sm text-saffron-900">
                  {dest.verificationNote}
                </div>
              )}

              <p className="text-sm text-ink-600 line-clamp-3 leading-relaxed">
                {dest.description}
              </p>

              {dest.signatureDishes && dest.signatureDishes.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {dest.signatureDishes.map((dish, i) => (
                    <span key={i} className="px-1.5 py-0.5 rounded bg-saffron-50 text-saffron-800 text-sm border border-saffron-100">
                      {dish}
                    </span>
                  ))}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2 border-t border-chalk-200 text-sm">
                <a
                  href={dest.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-ink-900 hover:text-ink-900 font-semibold"
                >
                  <ExternalLink className="w-3 h-3" /> Maps
                </a>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setEditingDest(dest)}
                    className="p-1 rounded text-ink-600 hover:text-ink-800 hover:bg-chalk-100"
                    title="Edit Venue"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete "${dest.name}" from saved destinations?`)) {
                        deleteDestination(dest.id);
                      }
                    }}
                    className="p-1 rounded text-ink-600 hover:text-ink-900 hover:bg-saffron-50"
                    title="Delete Venue"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Custom Place Modal */}
      {isAddModalOpen && (
        <div className="scrim">
          <div className="dialog max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between pb-3 border-b border-chalk-200 mb-4">
              <h3 className="font-display text-xl font-bold text-ink-900">Add Custom Destination</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="btn-icon" aria-label="Close"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveNewDestination} className="space-y-4 text-sm">
              <div>
                <label className="field-label">Venue Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Yellow Lane Cafe, Ari"
                  value={newDest.name}
                  onChange={(e) => setNewDest({ ...newDest, name: e.target.value })}
                  className="field"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="field-label">City / Region</label>
                  <select
                    value={newDest.city}
                    onChange={(e) => setNewDest({ ...newDest, city: e.target.value as City })}
                    className="field"
                  >
                    <option value="Bangkok">Bangkok</option>
                    <option value="Pattaya">Pattaya</option>
                    <option value="Bang Saen">Bang Saen</option>
                    <option value="Si Racha">Si Racha</option>
                    <option value="Ang Sila">Ang Sila</option>
                  </select>
                </div>

                <div>
                  <label className="field-label">Category</label>
                  <select
                    value={newDest.category}
                    onChange={(e) => setNewDest({ ...newDest, category: e.target.value as Category })}
                    className="field"
                  >
                    <option value="Food / Restaurant">Food / Restaurant</option>
                    <option value="Café / Coffee">Café / Coffee</option>
                    <option value="Cocktail Bar">Cocktail Bar</option>
                    <option value="Attraction">Attraction</option>
                    <option value="Temple / Culture">Temple / Culture</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Beach">Beach</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="field-label">Neighborhood / Address</label>
                <input
                  type="text"
                  placeholder="e.g. Soi Ari 1, Phaya Thai, Bangkok"
                  value={newDest.neighborhood}
                  onChange={(e) => setNewDest({ ...newDest, neighborhood: e.target.value })}
                  className="field"
                />
              </div>

              <div>
                <label className="field-label">Notes</label>
                <textarea
                  rows={3}
                  placeholder="Atmosphere, specialty coffee roasts, signature dishes..."
                  value={newDest.description}
                  onChange={(e) => setNewDest({ ...newDest, description: e.target.value })}
                  className="field"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="field-label">Estimated Cost (THB)</label>
                  <input
                    type="number"
                    value={newDest.priceTHB}
                    onChange={(e) => setNewDest({ ...newDest, priceTHB: Number(e.target.value) })}
                    className="field"
                  />
                </div>

                <div>
                  <label className="field-label">Verification Status</label>
                  <select
                    value={newDest.verificationStatus}
                    onChange={(e) => setNewDest({ ...newDest, verificationStatus: e.target.value as VerificationStatus })}
                    className="field"
                  >
                    <option value="verified">Verified</option>
                    <option value="needs_verification">Needs Verification</option>
                    <option value="wishlist">Wishlist</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-chalk-200">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="btn btn-quiet"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  Save Venue
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Existing Modal */}
      {editingDest && (
        <div className="scrim">
          <div className="dialog max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between pb-3 border-b border-chalk-200 mb-4">
              <h3 className="font-display text-xl font-bold text-ink-900">Edit Destination</h3>
              <button
                onClick={() => setEditingDest(null)}
                className="btn-icon" aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <label className="field-label">Name</label>
                <input
                  type="text"
                  value={editingDest.name}
                  onChange={(e) => setEditingDest({ ...editingDest, name: e.target.value })}
                  className="field"
                />
              </div>

              <div>
                <label className="field-label">Description</label>
                <textarea
                  rows={3}
                  value={editingDest.description}
                  onChange={(e) => setEditingDest({ ...editingDest, description: e.target.value })}
                  className="field"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="field-label">Operating Hours</label>
                  <input
                    type="text"
                    value={editingDest.operatingHours}
                    onChange={(e) => setEditingDest({ ...editingDest, operatingHours: e.target.value })}
                    className="field"
                  />
                </div>

                <div>
                  <label className="field-label">Est. Cost (THB)</label>
                  <input
                    type="number"
                    value={editingDest.priceTHB}
                    onChange={(e) => setEditingDest({ ...editingDest, priceTHB: Number(e.target.value) })}
                    className="field"
                  />
                </div>
              </div>

              <div>
                <label className="field-label">Personal Notes</label>
                <textarea
                  rows={2}
                  value={editingDest.personalNotes}
                  onChange={(e) => setEditingDest({ ...editingDest, personalNotes: e.target.value })}
                  className="field"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-chalk-200">
                <button
                  onClick={() => setEditingDest(null)}
                  className="btn btn-quiet"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    updateDestination(editingDest.id, editingDest);
                    setEditingDest(null);
                  }}
                  className="btn btn-primary"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
