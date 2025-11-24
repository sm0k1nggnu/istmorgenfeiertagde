export async function getData(date: string) {
  const res = await fetch(`https://ipty.de/feiertag/api.php?do=isFeiertagInfo&datum=${date}`)
  if (!res.ok) {
    throw new Error('Failed to fetch data')
  }
  return res.json()
}
