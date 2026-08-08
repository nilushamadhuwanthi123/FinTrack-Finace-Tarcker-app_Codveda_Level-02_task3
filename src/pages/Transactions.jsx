import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';
import PageHeader from '../components/common/PageHeader.jsx';
import Modal from '../components/common/Modal.jsx';
import TransactionForm from '../components/transactions/TransactionForm.jsx';
import TransactionList from '../components/transactions/TransactionList.jsx';

export default function Transactions() {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  function openAdd() {
    setEditing(null);
    setModalOpen(true);
  }

  function openEdit(transaction) {
    setEditing(transaction);
    setModalOpen(true);
  }

  function handleSubmit(data) {
    if (editing) {
      updateTransaction(editing.id, data);
    } else {
      addTransaction(data);
    }
    setModalOpen(false);
    setEditing(null);
  }

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Transactions"
        subtitle={`${transactions.length} total transaction${transactions.length === 1 ? '' : 's'}`}
        action={
          <button
            onClick={openAdd}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-violet-500 text-white text-sm font-medium shadow-md shadow-emerald-500/20 hover:shadow-lg transition-shadow"
          >
            <Plus size={16} /> <span className="hidden sm:inline">Add Transaction</span>
          </button>
        }
      />

      <div className="surface rounded-2xl p-5 shadow-sm">
        <TransactionList
          transactions={transactions}
          onEdit={openEdit}
          onDelete={(id) => setConfirmDeleteId(id)}
        />
      </div>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Transaction' : 'Add Transaction'}>
        <TransactionForm initial={editing} onSubmit={handleSubmit} onCancel={() => setModalOpen(false)} />
      </Modal>

      <Modal open={!!confirmDeleteId} onClose={() => setConfirmDeleteId(null)} title="Delete transaction?" maxWidth="max-w-sm">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">
          This can’t be undone. The transaction will be permanently removed.
        </p>
        <div className="flex gap-3">
          <button
            onClick={() => setConfirmDeleteId(null)}
            className="flex-1 py-2.5 rounded-xl text-sm font-medium surface-2"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              deleteTransaction(confirmDeleteId);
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
