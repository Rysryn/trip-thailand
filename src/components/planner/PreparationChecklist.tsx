import React, { useState } from 'react';
import { useTrip } from '../../context/TripContext';
import { ChecklistItem } from '../../types';
import { 
  CheckSquare, 
  Square, 
  Plus, 
  Filter, 
  Trash2, 
  AlertCircle, 
  CheckCircle2, 
  Plane, 
  FileText, 
  Building, 
  Car, 
  Sparkles, 
  Luggage 
} from 'lucide-react';

export const PreparationChecklist: React.FC = () => {
  const { checklist, toggleChecklistItem, addChecklistItem, deleteChecklistItem } = useTrip();

  const [activeSection, setActiveSection] = useState<string>('All');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [newTask, setNewTask] = useState<Partial<ChecklistItem>>({
    section: 'Custom',
    title: '',
    description: '',
    priority: 'recommended',
    completed: false
  });

  const sections = ['All', 'Flights', 'Documents', 'Accommodation', 'Transport', 'Activities', 'Essentials', 'Custom'];

  const completedCount = checklist.filter(c => c.completed).length;
  const progressPercent = Math.round((completedCount / (checklist.length || 1)) * 100);

  const filtered = checklist.filter(item => {
    if (activeSection === 'All') return true;
    return item.section === activeSection;
  });

  const handleSaveTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.title) return;

    addChecklistItem({
      id: `chk-${Date.now()}`,
      section: newTask.section as ChecklistItem['section'] || 'Custom',
      title: newTask.title,
      description: newTask.description || '',
      completed: false,
      priority: newTask.priority as ChecklistItem['priority'] || 'recommended'
    });

    setIsAddModalOpen(false);
    setNewTask({
      section: 'Custom',
      title: '',
      description: '',
      priority: 'recommended',
      completed: false
    });
  };

  const getSectionIcon = (sec: string) => {
    switch (sec) {
      case 'Flights': return <Plane className="w-3.5 h-3.5" />;
      case 'Documents': return <FileText className="w-3.5 h-3.5" />;
      case 'Accommodation': return <Building className="w-3.5 h-3.5" />;
      case 'Transport': return <Car className="w-3.5 h-3.5" />;
      case 'Activities': return <Sparkles className="w-3.5 h-3.5" />;
      case 'Essentials': return <Luggage className="w-3.5 h-3.5" />;
      default: return <CheckSquare className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="pb-4 border-b border-ink-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink-900">
            Checklist
          </h2>
          <p className="text-sm text-ink-600 mt-0.5">
            Bookings, entry rules for Indian travellers, scooter licences and venues to double-check.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="btn btn-primary self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> Add a task
        </button>
      </div>

      {/* Progress Card */}
      <div className="p-5 rounded-lg bg-white border border-ink-200 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-ink-900" />
            <span className="font-display font-semibold text-xl text-ink-900">
              Trip Preparation Progress
            </span>
          </div>
          <span className=" text-sm font-bold text-ink-900">
            {completedCount} / {checklist.length} Completed ({progressPercent}%)
          </span>
        </div>

        <div className="w-full h-2.5 rounded-full bg-chalk-200 overflow-hidden">
          <div
            className="h-full bg-ink-900 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Section Filter Pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {sections.map((sec) => (
          <button
            key={sec}
            onClick={() => setActiveSection(sec)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold whitespace-nowrap transition-all ${
              activeSection === sec
                ? 'bg-ink-900 text-white'
                : 'bg-white border border-ink-200 text-ink-700 hover:bg-chalk-100'
            }`}
          >
            {getSectionIcon(sec)}
            <span>{sec}</span>
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="space-y-2.5">
        {filtered.map((item) => (
          <div
            key={item.id}
            className={`p-3.5 rounded-lg border transition-all flex items-start justify-between gap-3 ${
              item.completed
                ? 'bg-chalk-50 border-chalk-200 opacity-70'
                : 'bg-white border-ink-200 hover:border-ink-300'
            }`}
          >
            <div className="flex items-start gap-3 flex-1">
              <button
                onClick={() => toggleChecklistItem(item.id)}
                className="mt-0.5 text-ink-900 hover:text-ink-900 transition-colors"
              >
                {item.completed ? (
                  <CheckSquare className="w-5 h-5 fill-ink-900 text-white" />
                ) : (
                  <Square className="w-5 h-5 text-ink-300 hover:text-ink-900" />
                )}
              </button>

              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-semibold ${item.completed ? 'line-through text-ink-600' : 'text-ink-900'}`}>
                    {item.title}
                  </span>
                  {item.priority === 'must' && (
                    <span className="px-1.5 py-0.2 rounded bg-taxi-100 text-taxi-800 text-sm font-bold">
                      Required
                    </span>
                  )}
                </div>
                {item.description && (
                  <p className="text-sm text-ink-600 leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-chalk-100 text-ink-600 text-sm">
                {item.section}
              </span>
              <button
                onClick={() => deleteChecklistItem(item.id)}
                className="text-ink-600 hover:text-taxi-600 p-1"
                title="Delete Task"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Task Modal */}
      {isAddModalOpen && (
        <div className="scrim">
          <div className="dialog max-w-md p-6">
            <div className="flex items-center justify-between pb-3 border-b border-chalk-200 mb-4">
              <h3 className="font-display text-xl font-bold text-ink-900">Add Checklist Item</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="btn-icon" aria-label="Close"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveTask} className="space-y-4 text-sm">
              <div>
                <label className="field-label">Task Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Confirm international roaming bundle"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  className="field"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="field-label">Category Section</label>
                  <select
                    value={newTask.section}
                    onChange={(e) => setNewTask({ ...newTask, section: e.target.value as ChecklistItem['section'] })}
                    className="field"
                  >
                    <option value="Flights">Flights</option>
                    <option value="Documents">Documents</option>
                    <option value="Accommodation">Accommodation</option>
                    <option value="Transport">Transport</option>
                    <option value="Activities">Activities</option>
                    <option value="Essentials">Essentials</option>
                    <option value="Custom">Custom</option>
                  </select>
                </div>

                <div>
                  <label className="field-label">Priority</label>
                  <select
                    value={newTask.priority}
                    onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as ChecklistItem['priority'] })}
                    className="field"
                  >
                    <option value="must">Must Have (P0)</option>
                    <option value="recommended">Recommended</option>
                    <option value="optional">Optional</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="field-label">Details / Notes</label>
                <textarea
                  rows={2}
                  placeholder="Add specific instructions or links..."
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  className="field"
                />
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
                  Save Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
