import { describe, it, expect } from 'vitest'
import { fmtTime, fmtDate } from './format.js'

// ---------------------------------------------------------------------------
// fmtTime
// ---------------------------------------------------------------------------
describe('fmtTime', () => {
  it('returns null when given null', () => {
    expect(fmtTime(null)).toBeNull()
  })

  it('returns null when given undefined', () => {
    expect(fmtTime(undefined)).toBeNull()
  })

  it('formats 0 seconds as "0:00"', () => {
    expect(fmtTime(0)).toBe('0:00')
  })

  it('formats seconds below 60 with a zero-padded seconds part', () => {
    expect(fmtTime(9)).toBe('0:09')
    expect(fmtTime(59)).toBe('0:59')
  })

  it('formats exactly 60 seconds as "1:00"', () => {
    expect(fmtTime(60)).toBe('1:00')
  })

  it('formats 90 seconds as "1:30"', () => {
    expect(fmtTime(90)).toBe('1:30')
  })

  it('formats 3600 seconds (1 hour) as "60:00"', () => {
    expect(fmtTime(3600)).toBe('60:00')
  })

  it('formats 3661 seconds as "61:01"', () => {
    expect(fmtTime(3661)).toBe('61:01')
  })

  it('truncates fractional seconds (does not round up)', () => {
    // 70.9 s → 1 min 10.9 s → "1:10"
    expect(fmtTime(70.9)).toBe('1:10')
  })

  // Negative numbers: the function does not guard against them.
  // Math.floor on a negative value rounds away from zero, so both the
  // minutes and seconds parts end up negative — documenting the actual
  // current behaviour here.
  describe('negative numbers (unguarded behaviour)', () => {
    it('formats -1 s as "-1:-1" (floor rounds away from zero)', () => {
      expect(fmtTime(-1)).toBe('-1:-1')
    })

    it('formats -9 s as "-1:-9"', () => {
      expect(fmtTime(-9)).toBe('-1:-9')
    })

    it('formats -59 s as "-1:-59"', () => {
      expect(fmtTime(-59)).toBe('-1:-59')
    })

    it('formats -60 s as "-1:00" (minutes boundary)', () => {
      //

// ---------------------------------------------------------------------------
// fmtDate
// ---------------------------------------------------------------------------
describe('fmtDate', () => {
  it('returns "—" for null', () => {
    expect(fmtDate(null)).toBe('—')
  })

  it('returns "—" for undefined', () => {
    expect(fmtDate(undefined)).toBe('—')
  })

  it('returns "—" for an empty string', () => {
    expect(fmtDate('')).toBe('—')
  })

  it('returns a non-empty string for a valid ISO date string', () => {
    const result = fmtDate('2024-06-15T12:00:00.000Z')
    expect(typeof result).toBe('string')
    expect(result.length).toBeGreaterThan(0)
  })
})
