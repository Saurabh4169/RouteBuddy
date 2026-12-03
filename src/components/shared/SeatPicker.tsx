import { Armchair, CarFront } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SeatPickerProps {
  totalSeats: number;
  availableSeats: number;
  selectedSeats: number[];
  onToggleSeat: (seatNumber: number) => void;
  disabled?: boolean;
}

export function SeatPicker({
  totalSeats,
  availableSeats,
  selectedSeats,
  onToggleSeat,
  disabled = false,
}: SeatPickerProps) {
  const bookedCount = Math.max(0, totalSeats - availableSeats);
  const seats = Array.from({ length: totalSeats }, (_, idx) => {
    const seatNumber = idx + 1;
    const isBooked = seatNumber <= bookedCount;
    const isSelected = selectedSeats.includes(seatNumber);
    return { seatNumber, isBooked, isSelected };
  });

  return (
    <div className="rounded-2xl border border-border bg-muted/30 p-4">
      <div className="mb-3 flex items-center justify-between text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5 font-medium text-foreground">
          <CarFront className="h-4 w-4 text-primary" aria-hidden="true" />
          Vehicle Cabin Layout
        </span>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-sm border border-border bg-card" /> Free
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-sm bg-primary" /> Selected
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2.5 w-2.5 rounded-sm bg-muted-foreground/30" /> Booked
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-[260px] rounded-2xl border border-border bg-card p-3 shadow-soft">
        <div className="mb-3 flex items-center justify-between border-b border-dashed border-border pb-2 text-[11px] font-medium text-muted-foreground">
          <span>Front</span>
          <span className="rounded-md bg-secondary px-2 py-0.5 text-secondary-foreground">Driver</span>
        </div>

        <div className="grid grid-cols-3 gap-2.5" role="group" aria-label="Seat selection">
          {seats.map(({ seatNumber, isBooked, isSelected }) => (
            <button
              key={seatNumber}
              type="button"
              disabled={disabled || isBooked}
              aria-pressed={isSelected}
              aria-label={`Seat ${seatNumber}${isBooked ? ' unavailable' : isSelected ? ' selected' : ' available'}`}
              onClick={() => onToggleSeat(seatNumber)}
              className={cn(
                'tap-target flex flex-col items-center justify-center rounded-xl border text-xs font-semibold transition-all duration-150',
                isBooked && 'cursor-not-allowed border-transparent bg-muted text-muted-foreground/50',
                !isBooked &&
                  !isSelected &&
                  'border-border bg-card text-foreground hover:border-primary/60 hover:bg-primary/5',
                isSelected && 'border-primary bg-primary text-primary-foreground shadow-sm',
              )}
            >
              <Armchair className="h-4 w-4" aria-hidden="true" />
              <span className="mt-0.5">S{seatNumber}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
