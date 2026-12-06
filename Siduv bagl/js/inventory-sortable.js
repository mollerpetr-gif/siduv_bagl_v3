// Samostatný modul pro dotykové a myší přesouvání inventáře.
export function createInventorySortable(list, { canReorder, onReorder, onBlocked }) {
  if (!globalThis.Sortable) throw new Error('SortableJS se nepodařilo načíst.');
  return new globalThis.Sortable(list, {
    animation: 160,
    delay: 260,
    delayOnTouchOnly: true,
    touchStartThreshold: 5,
    fallbackOnBody: true,
    fallbackTolerance: 4,
    ghostClass: 'sortable-ghost',
    chosenClass: 'sortable-chosen',
    dragClass: 'sortable-drag',
    filter: 'button, input, select, textarea',
    preventOnFilter: false,
    onEnd: (evt) => {
      if (evt.oldIndex == null || evt.newIndex == null || evt.oldIndex === evt.newIndex) return;
      if (!canReorder()) {
        onBlocked();
        return;
      }
      onReorder(evt.oldIndex, evt.newIndex);
    }
  });
}
