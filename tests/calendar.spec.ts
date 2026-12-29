// tests/calendar.spec.ts
import { test, expect } from '@playwright/test';
import dayjs from 'dayjs';
import calendar from 'dayjs/plugin/calendar';

dayjs.extend(calendar);

test('shows friendly dates', () => {
  expect(dayjs().calendar()).toContain('Today at');
  expect(dayjs().add(1, 'day').calendar()).toContain('Tomorrow at');
});