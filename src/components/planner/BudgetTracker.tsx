import React, { useState } from 'react';
import { useTrip } from '../../context/TripContext';
import { BudgetItem, ExpenseCategory } from '../../types';
import { 
  DollarSign, 
  Plus, 
  CheckCircle2, 
  Trash2, 
  Edit2, 
  TrendingUp, 
  PieChart, 
  ArrowRightLeft,
  Calendar
} from 'lucide-react';

export const BudgetTracker: React.FC = () => {
  const { 
    budgetItems, 
    addBudgetItem, 
    updateBudgetItem, 
    deleteBudgetItem, 
    toggleBudgetItemPaid,
    thbToInrRate,
    setThbToInrRate,
    formatTHB,
    formatINR,
    formatDualCurrency 
  } = useTrip();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<BudgetItem | null>(null);

  // New item state
  const [newItem, setNewItem] = useState<Partial<BudgetItem>>({
    category: 'Food',
    title: '',
    payer: 'Both',
    plannedCostTHB: 500,
    actualCostTHB: 0,
    notes: '',
    paid: false
  });

  // Totals
  const totalPlannedTHB = budgetItems.reduce((acc, item) => acc + (item.plannedCostTHB || 0), 0);
  const totalActualTHB = budgetItems.reduce((acc, item) => acc + (item.actualCostTHB || 0), 0);
  const totalPaidTHB = budgetItems.filter(b => b.paid).reduce((acc, item) => acc + (item.actualCostTHB || item.plannedCostTHB || 0), 0);
  const perPersonPlanned = Math.round(totalPlannedTHB / 2);

  // Category Aggregates
  const categoryTotals = budgetItems.reduce((acc, item) => {
    const cat = item.category;
    if (!acc[cat]) acc[cat] = 0;
    acc[cat] += item.plannedCostTHB || 0;
    return acc;
  }, {} as Record<string, number>);

  const handleSaveNewItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem.title) return;

    addBudgetItem({
      id: `budget-${Date.now()}`,
      category: newItem.category as ExpenseCategory || 'Miscellaneous',
      title: newItem.title,
      payer: newItem.payer as 'Both' | 'Traveller 1' | 'Traveller 2' || 'Both',
      plannedCostTHB: Number(newItem.plannedCostTHB) || 0,
      actualCostTHB: Number(newItem.actualCostTHB) || 0,
      notes: newItem.notes || '',
      paid: Boolean(newItem.paid)
    });

    setIsAddModalOpen(false);
    setNewItem({
      category: 'Food',
      title: '',
      payer: 'Both',
      plannedCostTHB: 500,
      actualCostTHB: 0,
      paid: false
    });
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="pb-4 border-b border-ink-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink-900">
            Budget
          </h2>
          <p className="text-sm text-ink-600 mt-0.5">
            Flights, hotels, transport, food and drinks, in baht and rupees.
          </p>
        </div>

        {/* Currency Rate Controller */}
        <div className="flex items-center gap-3 p-2 rounded-lg bg-chalk-100 border border-chalk-200 text-sm">
          <div className="flex items-center gap-1.5 text-ink-700">
            <ArrowRightLeft className="w-3.5 h-3.5 text-ink-900" />
            <span>1 THB =</span>
            <input
              type="number"
              step="0.01"
              value={thbToInrRate}
              onChange={(e) => setThbToInrRate(parseFloat(e.target.value) || 2.45)}
              className="w-16 px-1.5 py-0.5 rounded border border-ink-200 bg-white font-bold text-ink-900 text-center"
            />
            <span>INR (₹)</span>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="btn btn-primary"
          >
            <Plus className="w-3.5 h-3.5" /> Add expense
          </button>
        </div>
      </div>

      {/* Top Level Metric Dashboard */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-lg bg-ink-900 text-chalk-100 border border-ink-800 space-y-1">
          <span className="text-sm text-ink-200 font-bold block">
            Total for two
          </span>
          <div className="font-display text-3xl sm:text-4xl font-semibold text-saffron-400">
            {formatTHB(totalPlannedTHB)}
          </div>
          <span className="text-sm text-ink-200">
            approx {formatINR(totalPlannedTHB)}
          </span>
        </div>

        <div className="p-4 rounded-lg bg-saffron-50 border border-saffron-200 space-y-1">
          <span className="text-sm text-saffron-800 font-bold block">
            Per person
          </span>
          <div className="font-display text-3xl sm:text-4xl font-semibold text-ink-900">
            {formatTHB(perPersonPlanned)}
          </div>
          <span className="text-sm text-saffron-800">
            approx {formatINR(perPersonPlanned)}
          </span>
        </div>

        <div className="p-4 rounded-lg bg-white border border-ink-200 space-y-1">
          <span className="text-sm text-ink-600 font-bold block">
            Spent so far
          </span>
          <div className="font-display text-3xl sm:text-4xl font-semibold text-ink-900">
            {formatTHB(totalActualTHB)}
          </div>
          <span className="text-sm text-ink-600">
            approx {formatINR(totalActualTHB)}
          </span>
        </div>

        <div className="p-4 rounded-lg bg-white border border-ink-200 space-y-1">
          <span className="text-sm text-ink-600 font-bold block">
            Paid or reserved
          </span>
          <div className="font-display text-3xl sm:text-4xl font-semibold text-pine-700">
            {formatTHB(totalPaidTHB)}
          </div>
          <span className="text-sm text-ink-600">
            {Math.round((totalPaidTHB / (totalPlannedTHB || 1)) * 100)}% paid
          </span>
        </div>
      </div>

      {/* Category Visual Bars */}
      <div className="p-5 rounded-lg bg-white border border-ink-200 space-y-4">
        <h3 className="font-display font-semibold text-xl text-ink-900">
          Planned spending by category
        </h3>
        <div className="space-y-3">
          {Object.entries(categoryTotals).map(([cat, amount]) => {
            const percent = Math.round((amount / (totalPlannedTHB || 1)) * 100);
            return (
              <div key={cat} className="space-y-1 text-sm">
                <div className="flex items-center justify-between font-medium">
                  <span className="text-ink-800">{cat}</span>
                  <div className="flex items-center gap-2">
                    <span className=" text-ink-900 font-bold">{formatTHB(amount)}</span>
                    <span className="text-sm text-ink-600">({percent}%)</span>
                  </div>
                </div>
                <div className="w-full h-2 rounded-full bg-chalk-200 overflow-hidden">
                  <div
                    className="h-full bg-ink-900 rounded-full transition-all duration-500"
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Detailed Expense Table */}
      <div className="p-5 rounded-lg bg-white border border-ink-200 space-y-4">
        <h3 className="font-display font-semibold text-xl text-ink-900">
          All expenses ({budgetItems.length})
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-chalk-200 text-sm text-ink-600 bg-chalk-50">
              <tr>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Category</th>
                <th className="py-2.5 px-3">Item Description</th>
                <th className="py-2.5 px-3 text-right">Planned (THB)</th>
                <th className="py-2.5 px-3 text-right">Est. INR</th>
                <th className="py-2.5 px-3 text-right">Actual (THB)</th>
                <th className="py-2.5 px-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-chalk-100">
              {budgetItems.map((item) => (
                <tr key={item.id} className="hover:bg-chalk-50/60 transition-colors">
                  <td className="py-2.5 px-3">
                    <button
                      onClick={() => toggleBudgetItemPaid(item.id)}
                      className={`px-2 py-0.5 rounded text-sm font-bold ${
                        item.paid ? 'bg-pine-100 text-pine-800' : 'bg-chalk-100 text-ink-600'
                      }`}
                    >
                      {item.paid ? '✓ Paid' : 'Pending'}
                    </button>
                  </td>
                  <td className="py-2.5 px-3 font-semibold text-ink-700">
                    {item.category}
                  </td>
                  <td className="py-2.5 px-3 text-ink-900">
                    <div className="font-medium">{item.title}</div>
                    {item.notes && <div className="text-sm text-ink-600">{item.notes}</div>}
                  </td>
                  <td className="py-2.5 px-3 text-right font-bold text-ink-900">
                    ฿{item.plannedCostTHB.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3 text-right text-ink-600 text-sm">
                    {formatINR(item.plannedCostTHB)}
                  </td>
                  <td className="py-2.5 px-3 text-right text-ink-900">
                    ฿{item.actualCostTHB.toLocaleString()}
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => setEditingItem(item)}
                        className="p-1 rounded text-ink-600 hover:text-ink-800"
                        title="Edit Item"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => deleteBudgetItem(item.id)}
                        className="p-1 rounded text-ink-600 hover:text-ink-900"
                        title="Delete Item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {isAddModalOpen && (
        <div className="scrim">
          <div className="dialog max-w-md p-6">
            <div className="flex items-center justify-between pb-3 border-b border-chalk-200 mb-4">
              <h3 className="font-display text-xl font-bold text-ink-900">Add an expense</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="btn-icon" aria-label="Close"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveNewItem} className="space-y-4 text-sm">
              <div>
                <label className="field-label">Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Chatuchak ceramics shopping"
                  value={newItem.title}
                  onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                  className="field"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="field-label">Category</label>
                  <select
                    value={newItem.category}
                    onChange={(e) => setNewItem({ ...newItem, category: e.target.value as ExpenseCategory })}
                    className="field"
                  >
                    <option value="Food">Food</option>
                    <option value="Cocktails & Nightlife">Cocktails & Nightlife</option>
                    <option value="Shopping & Souvenirs">Shopping & Souvenirs</option>
                    <option value="Local Transport">Local Transport</option>
                    <option value="Attractions & Temples">Attractions & Temples</option>
                    <option value="Hotels">Hotels</option>
                    <option value="Miscellaneous">Miscellaneous</option>
                  </select>
                </div>

                <div>
                  <label className="field-label">Planned Cost (THB)</label>
                  <input
                    type="number"
                    value={newItem.plannedCostTHB}
                    onChange={(e) => setNewItem({ ...newItem, plannedCostTHB: Number(e.target.value) })}
                    className="field"
                  />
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
                  Add Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
