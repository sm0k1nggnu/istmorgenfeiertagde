'use client'

import type { HolidaysTypes } from './Holidays.types'
import styles from './Holiday.styles.module.css'

async function getData(date) {
  const res = await fetch(`https://ipty.de/feiertag/api.php?do=isFeiertagInfo&datum=${date}`)
  if (!res.ok) {
    throw new Error('Failed to fetch data')
  }
  return res.json()
}

const isHoliday = (date: Date): boolean => {
  let now = new Date()
  let day = ('0' + now.getDate()).slice(-2)
  let month = ('0' + (now.getMonth() + 1)).slice(-2)
  let today = day + '.' + month + '.' + now.getFullYear()
  const data = getData(today)
  console.log(data)
  // $.get("https://ipty.de/feiertag/api.php", {
  //     'do': "isFeiertagInfo",
  //     'datum': today, /* oder zb. '14.04.2016' */
  //     'outformat': "d.m.Y",
  //     'loc': "BW,BY,BE,BB,HB,HH,HE,MV,NI,NW,RP,SL,SN,ST,SH,TH"
  // })
  // .done(function (data) {
  //     let d = $.parseJSON(data)
  //     if ('0' == d['isFeiertag']) {
  //         $('#istfeiertaginfo').html(d);
  //     }
  //     if ('1' == d['isFeiertag']) {
  //         $('#istfeiertaginfo').html(d['datum'] + ' / ' + d['title'] + ' / ' + d['locs']);
  //     }
  // }) , "json"
  // }
  return false
}

export const Holidays = (variant: HolidaysTypes) => {
  return <div className={styles.holidaycontainer}>{isHoliday() ? 'Ja' : 'Nein'}</div>
}
