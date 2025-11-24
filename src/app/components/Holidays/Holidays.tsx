'use client'

import { type HolidayData, isHoliday } from '@/actions/Holiday/isHoliday'
import { useEffect, useState } from 'react'
import holidayDescriptions from '../../../../assets/js/holidayDescriptions.json'
import styles from './Holidays.module.css'
import type { HolidaysTypes } from './Holidays.types'

interface HolidayDescription {
  title: string
  date: string
  desc: string
  wiki: string
}

/**
 * Decodes HTML entities
 */
function decodeHtml(html: string): string {
  const txt = document.createElement('textarea')
  txt.innerHTML = html
  return txt.value
}

/**
 * Normalizes text for matching (removes special characters, converts to lowercase)
 */
function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/&szlig;/g, 'ß')
    .replace(/ß/g, 'ss')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/[^a-z0-9]/g, '')
}

export const Holidays = ({ variant: _variant }: HolidaysTypes) => {
  const [holidayData, setHolidayData] = useState<HolidayData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchHoliday = async () => {
      try {
        setLoading(true)
        const data = await isHoliday()
        setHolidayData(data)
      } catch (err) {
        setError('Fehler beim Laden der Feiertagsdaten')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchHoliday()
  }, [])

  if (loading) {
    return <div className={styles.holidaycontainer}>Laden...</div>
  }

  if (error) {
    return <div className={styles.holidaycontainer}>{error}</div>
  }

  const isHolidayDay = holidayData?.isFeiertag === 1

  // Find holiday description
  let holidayDescription: HolidayDescription | undefined
  if (isHolidayDay && holidayData?.title) {
    const normalizedTitle = normalizeText(holidayData.title)
    holidayDescription = (holidayDescriptions as HolidayDescription[]).find(
      (desc) => normalizeText(desc.title) === normalizedTitle
    )
  }

  // Format locations
  let locationText = ''
  if (isHolidayDay && holidayData?.locs && holidayData.locs.length > 0) {
    locationText = holidayData.locs.join(', ')
  }

  return (
    <div className={styles.holidaycontainer}>
      <div className={styles.isHoliday}>{isHolidayDay ? 'Ja' : 'Nein'}</div>
      {isHolidayDay && holidayData?.title && (
        <>
          <h2 className={styles.holidayTitle}>Morgen ist {decodeHtml(holidayData.title)}</h2>
          {holidayDescription?.desc && <div className={styles.holidayDescription}>{holidayDescription.desc}</div>}
          {locationText && (
            <p className={styles.holidayLocation}>
              {decodeHtml(holidayData.title)} ist ein Feiertag in {locationText}
            </p>
          )}
        </>
      )}
    </div>
  )
}
