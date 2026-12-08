export default function Spinner() {
  return (
    <div className="flex items-center justify-center py-12">
      <div
        className="h-9 w-9 animate-spin border-2 border-rule border-t-signal"
        role="status"
        aria-label="Cargando"
      />
    </div>
  );
}
