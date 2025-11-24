import { getData } from './getHoliday'

export interface HolidayData {
  isFeiertag: number
  datum?: string
  title?: string
  locs?: string[]
}

/**
 * Gets tomorrow's date in dd.mm.yyyy format
 */
export function getTomorrowDate(): string {
  const date = new Date()
  date.setDate(date.getDate() + 1)
  const day = ('0' + date.getDate()).slice(-2)
  const month = ('0' + (date.getMonth() + 1)).slice(-2)
  const year = date.getFullYear()
  return `${day}.${month}.${year}`
}

/**
 * Checks if tomorrow is a holiday by fetching data from the API
 */
export async function isHoliday(): Promise<HolidayData | null> {
  try {
    const tomorrow = getTomorrowDate()
    const data = await getData(tomorrow)
    return data
  } catch (error) {
    console.error('Error checking holiday:', error)
    return null
  }
}
