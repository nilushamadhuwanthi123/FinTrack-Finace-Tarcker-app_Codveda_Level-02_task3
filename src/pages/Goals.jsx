import { useState } from 'react';
import { Plus, Target } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import PageHeader from '../components/common/PageHeader.jsx';
import Modal from '../components/common/Modal.jsx';
import GoalForm from '../components/goals/GoalForm.jsx';
import GoalCard from '../components/goals/GoalCard.jsx';
import EmptyState from '../components/common/EmptyState.jsx';

export default function Goals() {
  const { goals, addGoal, updateGoal, deleteGoal } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  function openAdd() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(goal) {
    setEditing(goal);
    setModalOpen(true);
  }

  function handleSubmit(data) {
    if (editing) {
      updateGoal(editing.id, data);
    } else {
      addGoal(data);
    }
    setModalOpen(false);
    setEditing(null);
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Financial Goals"
        subtitle="Set targets and watch your progress grow."
        action={
          <button
            onClick={openAdd}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-violet-500 to-emerald-500 text-white text-sm font-medium shadow-md shadow-violet-500/20 hover:shadow-lg transition-shadow"
          >
            <Plus size={16} /> <span className="hidden sm:inline">New Goal</span>
          </button>
        }
      />

      {goals.length === 0 ? (
        <div className="surface rounded-2xl shadow-sm">
          <EmptyState
            icon={Target}
            title="No goals yet"
            message="Create your first financial goal — a laptop, an emergency fund, a trip — and start tracking progress."
            action={
              <button onClick={openAdd} className="text-sm font-medium text-emerald-500 hover:underline">
                Create a goal
              </button>
            }
          />
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {goals.map((g, i) => (
            <GoalCard key={g.id} goal={g} index={i} onEdit={openEdit} onDelete={(id) => setConfirmDeleteId(id)} />
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Goal' : 'New Goal'}>
        <GoalForm initial={editing} onSubmit={handleSubmit} onCancel={() => setModalOpen(false)} />
      </Modal>

      <Modal open={!!confirmDeleteId} onClose={() => setConfirmDeleteId(null)} title="Delete goal?" maxWidth="max-w-sm">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          This will permanently remove the goal and its saved progress.
        </p>
        <div className="flex gap-3">
          <button onClick={() => setConfirmDeleteId(null)} className="flex-1 py-2.5 rounded-xl text-sm font-medium surface-2">
            Cancel
          </button>
          <button
            onClick={() => {
              deleteGoal(confirmDeleteId);
              setConfirmDeleteId(null);
            }}
            className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-red-500 text-white"
          >
            Delete
          </button>
        </div>
      </Modal>
    </div>
  );
}
