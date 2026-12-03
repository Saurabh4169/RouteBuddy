import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { OtpSixBoxInput } from '@/features/auth/components/OtpSixBoxInput';
import { formatINR, formatPhoneIN, formatTimeIN } from '@/lib/formatters';

describe('India formatters', () => {
  it('formats INR currency without decimals', () => {
    expect(formatINR(4000)).toBe('₹4,000');
    expect(formatINR(27200)).toBe('₹27,200');
  });

  it('formats 10-digit Indian mobile numbers', () => {
    expect(formatPhoneIN('9811045210')).toBe('+91 98110 45210');
  });

  it('formats 24h departure times to 12h AM/PM', () => {
    expect(formatTimeIN('08:30')).toBe('8:30 AM');
    expect(formatTimeIN('18:30')).toBe('6:30 PM');
  });
});

describe('OtpSixBoxInput', () => {
  it('supports pasting a 6-digit OTP across boxes', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<OtpSixBoxInput value="" onChange={onChange} />);

    const firstInput = screen.getByLabelText('OTP digit 1 of 6');
    await user.click(firstInput);
    await user.paste('123456');

    expect(onChange).toHaveBeenCalledWith('123456');
  });
});
