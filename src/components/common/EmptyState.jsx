export default function EmptyState({ icon: Icon, title, message, action }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6">
      {Icon && (
        <div className="w-14 h-14 rounded-2xl surface-2 flex items-center justify-center mb-4">
          <Icon size={26} className="text-slate-400" />
        </div>
      )}
      <h3 className="font-display font-semibold text-base mb-1">{title}</h3>
      {message && <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mb-4">{message}</p>}
      {action}
    </div>
  );
}
