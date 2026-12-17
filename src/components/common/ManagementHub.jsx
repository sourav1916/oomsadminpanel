import React, { useState } from 'react';
import RefreshButton from './RefreshButton';

function joinClasses(...classes) {
  return classes.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
}

export default function ManagementHub({
  eyebrow,
  title,
  description,
  accent = 'slate',
  summary,
  tabs,
  activeTab,
  onTabChange,
  onRefresh,
  refreshing = false,
  refreshLabel = 'Refresh',
  refreshTitle,
  actions,
  children,
  className = '',
  contentClassName = '',
  widthClassName = 'max-w-[1600px]',
  editLock = false,
}) {
  void accent;
  // editLock pages open read-only; the admin flips the switch to edit.
  const [editing, setEditing] = useState(false);
  const locked = editLock && !editing;

  return (
    <div className={joinClasses('min-h-0', className)}>
      <div className={joinClasses('mx-auto', widthClassName)}>
        <header className="mb-5 flex flex-col gap-4 border-b border-admin-border pb-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 max-w-3xl">
            {eyebrow && (
              <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-admin-accent-text">
                {eyebrow}
              </p>
            )}
            {title && (
              <h1 className="text-xl font-bold tracking-tight text-admin-text md:text-2xl">
                {title}
              </h1>
            )}
            {description && (
              <p className="mt-1 text-sm text-admin-text-sub">{description}</p>
            )}
          </div>

          {(summary || actions || onRefresh || editLock) && (
            <div className="flex flex-col items-stretch gap-3 sm:items-end">
              {summary}
              <div className="flex flex-wrap items-center justify-end gap-2">
                {onRefresh && (
                  <RefreshButton
                    type="button"
                    loading={refreshing}
                    onClick={onRefresh}
                    title={refreshTitle || refreshLabel}
                  >
                    {refreshLabel}
                  </RefreshButton>
                )}
                {editLock && (
                  <label className="inline-flex cursor-pointer select-none items-center gap-2 text-xs font-semibold text-admin-text-sub">
                    <input
                      type="checkbox"
                      role="switch"
                      className="peer sr-only"
                      checked={editing}
                      onChange={(e) => setEditing(e.target.checked)}
                      aria-label="Edit mode"
                    />
                    <span className="relative h-5 w-9 rounded-full bg-admin-border transition-colors after:absolute after:left-0.5 after:top-0.5 after:h-4 after:w-4 after:rounded-full after:bg-white after:transition-transform peer-checked:bg-admin-accent peer-checked:after:translate-x-4 peer-focus-visible:ring-2 peer-focus-visible:ring-admin-accent" />
                    {editing ? 'Editing' : 'Read only'}
                  </label>
                )}
                <fieldset disabled={locked} className="contents">
                  {actions}
                </fieldset>
              </div>
            </div>
          )}
        </header>

        {tabs?.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-1 border-b border-admin-border pb-3">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = tab.id === activeTab;
              const disabled = tab.disabled || false;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => !disabled && onTabChange && onTabChange(tab.id)}
                  disabled={disabled}
                  title={tab.title || tab.description || tab.label}
                  className={joinClasses(
                    'inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors',
                    isActive
                      ? 'bg-admin-accent-soft text-admin-accent-text'
                      : disabled
                        ? 'cursor-not-allowed text-admin-muted opacity-50'
                        : 'text-admin-text-sub hover:bg-admin-raised hover:text-admin-text'
                  )}
                >
                  {Icon && <Icon size={13} />}
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        <fieldset disabled={locked} className={joinClasses('m-0 min-w-0 border-0 p-0', contentClassName)}>
          {children}
        </fieldset>
      </div>
    </div>
  );
}
