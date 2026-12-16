import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { 
  TripState, 
  Destination, 
  DayPlan, 
  Activity, 
  Accommodation, 
  TransportOption, 
  ScooterRental, 
  BudgetItem, 
  ChecklistItem, 
  JournalEntry, 
  LuggageOption 
} from '../types';
import { initialDestinations } from '../data/destinationsData';
import { 
  initialDayPlans, 
  initialAccommodations, 
  initialTransports, 
  initialScooters, 
  initialBudget, 
  initialChecklist, 
  initialJournalEntries, 
  initialLuggageOptions 
} from '../data/tripData';

interface TripContextType extends TripState {
  setTripTitle: (title: string) => void;
  setSubtitle: (subtitle: string) => void;
  setTagline: (tagline: string) => void;
  setStartDate: (date: string) => void;
  setTravellersCount: (count: number) => void;
  setTravellerNames: (names: [string, string]) => void;
  setThbToInrRate: (rate: number) => void;
  
  // Destination actions
  addDestination: (dest: Destination) => void;
  updateDestination: (id: string, partial: Partial<Destination>) => void;
  deleteDestination: (id: string) => void;
  toggleDestinationVisited: (id: string) => void;
  
  // Activity actions
  addActivity: (dayNumber: number, activity: Activity) => void;
  updateActivity: (dayNumber: number, activityId: string, partial: Partial<Activity>) => void;
  deleteActivity: (dayNumber: number, activityId: string) => void;
  reorderActivities: (dayNumber: number, startIndex: number, endIndex: number) => void;
  moveActivityToDay: (sourceDay: number, targetDay: number, activityId: string) => void;
  toggleActivityComplete: (dayNumber: number, activityId: string) => void;
  
  // Day actions
  updateDayPlan: (dayNumber: number, partial: Partial<DayPlan>) => void;
  
  // Accommodation actions
  updateAccommodation: (id: string, partial: Partial<Accommodation>) => void;
  
  // Transport actions
  updateTransport: (id: string, partial: Partial<TransportOption>) => void;
  
  // Scooter actions
  updateScooter: (id: string, partial: Partial<ScooterRental>) => void;
  
  // Budget actions
  addBudgetItem: (item: BudgetItem) => void;
  updateBudgetItem: (id: string, partial: Partial<BudgetItem>) => void;
  deleteBudgetItem: (id: string) => void;
  toggleBudgetItemPaid: (id: string) => void;
  
  // Checklist actions
  toggleChecklistItem: (id: string) => void;
  addChecklistItem: (item: ChecklistItem) => void;
  updateChecklistItem: (id: string, partial: Partial<ChecklistItem>) => void;
  deleteChecklistItem: (id: string) => void;
  
  // Journal actions
  addJournalEntry: (entry: JournalEntry) => void;
  updateJournalEntry: (id: string, partial: Partial<JournalEntry>) => void;
  deleteJournalEntry: (id: string) => void;
  
  // Luggage selection
  setSelectedLuggageOption: (id: string) => void;
  
  // Notes
  setCustomNote: (key: string, value: string) => void;
  
  // Utility / Data management
  resetToDefaults: () => void;
  exportTripData: () => string;
  importTripData: (jsonData: string) => boolean;
  formatTHB: (amount: number) => string;
  formatINR: (amount: number) => string;
  formatDualCurrency: (amountTHB: number) => { thb: string; inr: string; combined: string };
}

const STORAGE_KEY = 'thailand_travel_magazine_planner_v1';

const defaultState: TripState = {
  tripTitle: 'THAILAND',
  subtitle: 'A JOURNEY THROUGH THE CITY & COAST',
  tagline: 'Street food, hidden bars, local neighbourhoods and coastal escapes.',
  startDate: '2025-11-15', // Provisional editable date
  travellers: 2,
  travellerNames: ['Traveller 1', 'Traveller 2'],
  thbToInrRate: 2.45, // 1 THB ≈ ₹2.45 INR
  destinations: initialDestinations,
  dayPlans: initialDayPlans,
  accommodations: initialAccommodations,
  transports: initialTransports,
  scooters: initialScooters,
  budgetItems: initialBudget,
  checklist: initialChecklist,
  journalEntries: initialJournalEntries,
  luggageOptions: initialLuggageOptions,
  selectedLuggageOption: 'opt-private-car',
  customNotes: {
    'things_we_might_change': 'Check whether we want a lazy morning on Day 3 before taking the private car to Pattaya.',
    'places_to_research': 'Verify if Space & Time Cube+ at Seacon Bangkae is still running or has updated ticket requirements.',
    'restaurants_to_try': 'Rung Rueang pork Tom Yum noodles, Mae Varee tri-colour mango sticky rice, Here Hai crab fried rice.',
    'bars_to_visit': 'Teens of Thailand, Asia Today, Tep Bar, BAR US, Tichuca Rooftop Bar.',
    'shopping_wishlist': 'Filmcamera Papa vintage 35mm cameras, Big C dried mangoes & curry pastes, Daddy & The Muscle Academy stickers.',
    'rainy_day_alternatives': 'ICONSIAM & SOOKSIAM floating market, Terminal 21, Mega Plaza camera browsing.',
    'experiences_to_book': 'BAR US cocktail flights, Jeh O Chula Klook fast-track voucher, Sanctuary of Truth tickets.'
  }
};

const TripContext = createContext<TripContextType | undefined>(undefined);

export const TripProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<TripState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...defaultState,
          ...parsed,
          // Ensure arrays are merged with fallback if empty
          destinations: parsed.destinations?.length ? parsed.destinations : defaultState.destinations,
          dayPlans: parsed.dayPlans?.length ? parsed.dayPlans : defaultState.dayPlans,
          accommodations: parsed.accommodations?.length ? parsed.accommodations : defaultState.accommodations,
          transports: parsed.transports?.length ? parsed.transports : defaultState.transports,
          scooters: parsed.scooters?.length ? parsed.scooters : defaultState.scooters,
          budgetItems: parsed.budgetItems?.length ? parsed.budgetItems : defaultState.budgetItems,
          checklist: parsed.checklist?.length ? parsed.checklist : defaultState.checklist,
          journalEntries: parsed.journalEntries?.length ? parsed.journalEntries : defaultState.journalEntries,
        };
      }
    } catch (e) {
      console.error('Failed to load saved trip data from localStorage:', e);
    }
    return defaultState;
  });

  // Persist state changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.error('Failed to save trip data to localStorage:', e);
    }
  }, [state]);

  const setTripTitle = (tripTitle: string) => setState(prev => ({ ...prev, tripTitle }));
  const setSubtitle = (subtitle: string) => setState(prev => ({ ...prev, subtitle }));
  const setTagline = (tagline: string) => setState(prev => ({ ...prev, tagline }));
  const setStartDate = (startDate: string) => setState(prev => ({ ...prev, startDate }));
  const setTravellersCount = (travellers: number) => setState(prev => ({ ...prev, travellers }));
  const setTravellerNames = (travellerNames: [string, string]) => setState(prev => ({ ...prev, travellerNames }));
  const setThbToInrRate = (thbToInrRate: number) => setState(prev => ({ ...prev, thbToInrRate }));

  // Destinations
  const addDestination = (dest: Destination) => {
    setState(prev => ({ ...prev, destinations: [dest, ...prev.destinations] }));
  };

  const updateDestination = (id: string, partial: Partial<Destination>) => {
    setState(prev => ({
      ...prev,
      destinations: prev.destinations.map(d => d.id === id ? { ...d, ...partial } : d)
    }));
  };

  const deleteDestination = (id: string) => {
    setState(prev => ({
      ...prev,
      destinations: prev.destinations.filter(d => d.id !== id)
    }));
  };

  const toggleDestinationVisited = (id: string) => {
    setState(prev => ({
      ...prev,
      destinations: prev.destinations.map(d => d.id === id ? { ...d, visited: !d.visited } : d)
    }));
  };

  // Activities
  const addActivity = (dayNumber: number, activity: Activity) => {
    setState(prev => ({
      ...prev,
      dayPlans: prev.dayPlans.map(dp => {
        if (dp.dayNumber === dayNumber) {
          return { ...dp, activities: [...dp.activities, activity] };
        }
        return dp;
      })
    }));
  };

  const updateActivity = (dayNumber: number, activityId: string, partial: Partial<Activity>) => {
    setState(prev => ({
      ...prev,
      dayPlans: prev.dayPlans.map(dp => {
        if (dp.dayNumber === dayNumber) {
          return {
            ...dp,
            activities: dp.activities.map(act => act.id === activityId ? { ...act, ...partial } : act)
          };
        }
        return dp;
      })
    }));
  };

  const deleteActivity = (dayNumber: number, activityId: string) => {
    setState(prev => ({
      ...prev,
      dayPlans: prev.dayPlans.map(dp => {
        if (dp.dayNumber === dayNumber) {
          return {
            ...dp,
            activities: dp.activities.filter(act => act.id !== activityId)
          };
        }
        return dp;
      })
    }));
  };

  const reorderActivities = (dayNumber: number, startIndex: number, endIndex: number) => {
    setState(prev => ({
      ...prev,
      dayPlans: prev.dayPlans.map(dp => {
        if (dp.dayNumber === dayNumber) {
          const list = [...dp.activities];
          const [removed] = list.splice(startIndex, 1);
          list.splice(endIndex, 0, removed);
          return { ...dp, activities: list };
        }
        return dp;
      })
    }));
  };

  const moveActivityToDay = (sourceDay: number, targetDay: number, activityId: string) => {
    setState(prev => {
      let movedActivity: Activity | undefined;
      const updatedDayPlans = prev.dayPlans.map(dp => {
        if (dp.dayNumber === sourceDay) {
          const found = dp.activities.find(a => a.id === activityId);
          if (found) {
            movedActivity = { ...found, dayNumber: targetDay };
          }
          return { ...dp, activities: dp.activities.filter(a => a.id !== activityId) };
        }
        return dp;
      });

      if (!movedActivity) return prev;

      return {
        ...prev,
        dayPlans: updatedDayPlans.map(dp => {
          if (dp.dayNumber === targetDay) {
            return { ...dp, activities: [...dp.activities, movedActivity!] };
          }
          return dp;
        })
      };
    });
  };

  const toggleActivityComplete = (dayNumber: number, activityId: string) => {
    setState(prev => ({
      ...prev,
      dayPlans: prev.dayPlans.map(dp => {
        if (dp.dayNumber === dayNumber) {
          return {
            ...dp,
            activities: dp.activities.map(act => act.id === activityId ? { ...act, completed: !act.completed } : act)
          };
        }
        return dp;
      })
    }));
  };

  // Days
  const updateDayPlan = (dayNumber: number, partial: Partial<DayPlan>) => {
    setState(prev => ({
      ...prev,
      dayPlans: prev.dayPlans.map(dp => dp.dayNumber === dayNumber ? { ...dp, ...partial } : dp)
    }));
  };

  // Accommodations
  const updateAccommodation = (id: string, partial: Partial<Accommodation>) => {
    setState(prev => ({
      ...prev,
      accommodations: prev.accommodations.map(acc => acc.id === id ? { ...acc, ...partial } : acc)
    }));
  };

  // Transports
  const updateTransport = (id: string, partial: Partial<TransportOption>) => {
    setState(prev => ({
      ...prev,
      transports: prev.transports.map(t => t.id === id ? { ...t, ...partial } : t)
    }));
  };

  // Scooters
  const updateScooter = (id: string, partial: Partial<ScooterRental>) => {
    setState(prev => ({
      ...prev,
      scooters: prev.scooters.map(s => s.id === id ? { ...s, ...partial } : s)
    }));
  };

  // Budget
  const addBudgetItem = (item: BudgetItem) => {
    setState(prev => ({ ...prev, budgetItems: [item, ...prev.budgetItems] }));
  };

  const updateBudgetItem = (id: string, partial: Partial<BudgetItem>) => {
    setState(prev => ({
      ...prev,
      budgetItems: prev.budgetItems.map(b => b.id === id ? { ...b, ...partial } : b)
    }));
  };

  const deleteBudgetItem = (id: string) => {
    setState(prev => ({
      ...prev,
      budgetItems: prev.budgetItems.filter(b => b.id !== id)
    }));
  };

  const toggleBudgetItemPaid = (id: string) => {
    setState(prev => ({
      ...prev,
      budgetItems: prev.budgetItems.map(b => b.id === id ? { ...b, paid: !b.paid } : b)
    }));
  };

  // Checklist
  const toggleChecklistItem = (id: string) => {
    setState(prev => ({
      ...prev,
      checklist: prev.checklist.map(item => item.id === id ? { ...item, completed: !item.completed } : item)
    }));
  };

  const addChecklistItem = (item: ChecklistItem) => {
    setState(prev => ({ ...prev, checklist: [...prev.checklist, item] }));
  };

  const updateChecklistItem = (id: string, partial: Partial<ChecklistItem>) => {
    setState(prev => ({
      ...prev,
      checklist: prev.checklist.map(item => item.id === id ? { ...item, ...partial } : item)
    }));
  };

  const deleteChecklistItem = (id: string) => {
    setState(prev => ({
      ...prev,
      checklist: prev.checklist.filter(item => item.id !== id)
    }));
  };

  // Journal
  const addJournalEntry = (entry: JournalEntry) => {
    setState(prev => ({ ...prev, journalEntries: [entry, ...prev.journalEntries] }));
  };

  const updateJournalEntry = (id: string, partial: Partial<JournalEntry>) => {
    setState(prev => ({
      ...prev,
      journalEntries: prev.journalEntries.map(j => j.id === id ? { ...j, ...partial } : j)
    }));
  };

  const deleteJournalEntry = (id: string) => {
    setState(prev => ({
      ...prev,
      journalEntries: prev.journalEntries.filter(j => j.id !== id)
    }));
  };

  // Luggage Option
  const setSelectedLuggageOption = (selectedLuggageOption: string) => {
    setState(prev => ({ ...prev, selectedLuggageOption }));
  };

  // Notes
  const setCustomNote = (key: string, value: string) => {
    setState(prev => ({
      ...prev,
      customNotes: { ...prev.customNotes, [key]: value }
    }));
  };

  // Utilities
  const resetToDefaults = () => {
    setState(defaultState);
    localStorage.removeItem(STORAGE_KEY);
  };

  const exportTripData = () => {
    return JSON.stringify(state, null, 2);
  };

  const importTripData = (jsonData: string): boolean => {
    try {
      const parsed = JSON.parse(jsonData);
      if (parsed && typeof parsed === 'object') {
        setState({
          ...defaultState,
          ...parsed
        });
        return true;
      }
      return false;
    } catch (e) {
      console.error('Import failed:', e);
      return false;
    }
  };

  const formatTHB = (amount: number) => {
    return `฿${amount.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
  };

  const formatINR = (amount: number) => {
    const inr = Math.round(amount * state.thbToInrRate);
    return `₹${inr.toLocaleString('en-IN', { maximumFractionDigits: 0 })}`;
  };

  const formatDualCurrency = (amountTHB: number) => {
    const thb = formatTHB(amountTHB);
    const inr = formatINR(amountTHB);
    return {
      thb,
      inr,
      combined: `${thb} (approx ${inr})`
    };
  };

  return (
    <TripContext.Provider
      value={{
        ...state,
        setTripTitle,
        setSubtitle,
        setTagline,
        setStartDate,
        setTravellersCount,
        setTravellerNames,
        setThbToInrRate,
        addDestination,
        updateDestination,
        deleteDestination,
        toggleDestinationVisited,
        addActivity,
        updateActivity,
        deleteActivity,
        reorderActivities,
        moveActivityToDay,
        toggleActivityComplete,
        updateDayPlan,
        updateAccommodation,
        updateTransport,
        updateScooter,
        addBudgetItem,
        updateBudgetItem,
        deleteBudgetItem,
        toggleBudgetItemPaid,
        toggleChecklistItem,
        addChecklistItem,
        updateChecklistItem,
        deleteChecklistItem,
        addJournalEntry,
        updateJournalEntry,
        deleteJournalEntry,
        setSelectedLuggageOption,
        setCustomNote,
        resetToDefaults,
        exportTripData,
        importTripData,
        formatTHB,
        formatINR,
        formatDualCurrency
      }}
    >
      {children}
    </TripContext.Provider>
  );
};

export const useTrip = () => {
  const context = useContext(TripContext);
  if (!context) {
    throw new Error('useTrip must be used within a TripProvider');
  }
  return context;
};
