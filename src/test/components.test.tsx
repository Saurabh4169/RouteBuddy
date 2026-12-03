import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import { RouteCard } from '@/components/shared/RouteCard';
import { SeatPicker } from '@/components/shared/SeatPicker';
import { PhoneFrameWrapper } from '@/app/layouts/PhoneFrameWrapper';
import { findNearestNoidaZone } from '@/hooks/useCurrentLocation';
import { mockState } from '@/services/mock/mockDb';

describe('SeatPicker', () => {
  it('renders available and booked seats and toggles selection', async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(
      <SeatPicker
        totalSeats={7}
        availableSeats={3}
        selectedSeats={[5]}
        onToggleSeat={onToggle}
      />,
    );

    const bookedSeat = screen.getByLabelText('Seat 1 unavailable');
    expect(bookedSeat).toBeDisabled();

    const freeSeat = screen.getByLabelText('Seat 6 available');
    await user.click(freeSeat);
    expect(onToggle).toHaveBeenCalledWith(6);
  });
});

describe('RouteCard', () => {
  it('renders Noida corridor pricing and verified badge', () => {
    const route = mockState.routes[0]!;
    render(
      <MemoryRouter>
        <RouteCard route={route} />
      </MemoryRouter>,
    );

    expect(screen.getByText(/Sector 52 Metro → Sector 62 Electronic City/i)).toBeInTheDocument();
    expect(screen.getByText('₹4,000')).toBeInTheDocument();
    expect(screen.getByText(/Verified Fleet/i)).toBeInTheDocument();
  });

  it('renders PhoneFrameWrapper with iPhone status bar for desktop preview', () => {
    render(
      <MemoryRouter initialEntries={['/app']}>
        <PhoneFrameWrapper>
          <div>RouteBuddy Screen</div>
        </PhoneFrameWrapper>
      </MemoryRouter>,
    );

    expect(screen.getByText('RouteBuddy Screen')).toBeInTheDocument();
    expect(screen.getByText('9:41')).toBeInTheDocument();
  });

  it('matches GPS coordinates to nearest Noida hub', () => {
    const { zone, distanceKm } = findNearestNoidaZone(28.5978, 77.3624);
    expect(zone.id).toBe('sec-52');
    expect(distanceKm).toBeLessThan(0.5);
  });
});
