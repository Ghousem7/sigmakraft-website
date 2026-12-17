// Coins, quests and level of the visitor. Saved only in their own browser.
import { useCallback, useEffect, useRef, useState } from 'react'
import { sfx } from './sound.js'

export const QUESTS = [
  { id: 'start', title: 'On the road', hint: 'Drive to the first game' },
  { id: 'poke', title: 'Poke!', hint: 'Tap 5 different toys' },
  { id: 'smash', title: 'Wall breaker', hint: 'Drive through a wall' },
  { id: 'coins', title: 'Coin hunter', hint: 'Collect 30 coins in one drive' },
  { id: 'play', title: 'Player One', hint: 'Open one of our games' },
  { id: 'stacker', title: 'Stacker', hint: 'Stack 5 blocks in the bonus game' },
  { id: 'finish', title: 'Finish line', hint: 'Reach the end of the road' },
]

const QUEST_XP = 50
export const QUEST_COINS = 25
const RANKS = ['Rookie', 'Player', 'Pro', 'Legend']
const SAVE_KEY = 'sigmakraft-player'
const FRESH = { xp: 0, coins: 0, done: {} }

function load() {
  try {
    const s = JSON.parse(window.localStorage.getItem(SAVE_KEY))
    if (s && typeof s.xp === 'number') return { xp: s.xp, coins: s.coins || 0, done: s.done || {} }
  } catch {
    // a broken save just means starting fresh
  }
  return FRESH
}

export function usePlayer() {
  const [player, setPlayer] = useState(load)
  const [toast, setToast] = useState(null)
  const ref = useRef(player)
  const timer = useRef(0)
  const saver = useRef(0)

  const commit = useCallback((next) => {
    ref.current = next
    setPlayer(next)
    // Writing to disk for every single coin would make the drive stutter.
    clearTimeout(saver.current)
    saver.current = setTimeout(() => {
      try {
        window.localStorage.setItem(SAVE_KEY, JSON.stringify(ref.current))
      } catch {
        // private mode: progress lasts until the tab closes
      }
    }, 500)
  }, [])

  const award = useCallback(
    (id) => {
      const p = ref.current
      const quest = QUESTS.find((q) => q.id === id)
      if (!quest || p.done[id]) return
      commit({ xp: p.xp + QUEST_XP, coins: p.coins + QUEST_COINS, done: { ...p.done, [id]: true } })
      sfx.quest()
      setToast({ key: Date.now(), title: quest.title, text: `+${QUEST_COINS} coins` })
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setToast(null), 3300)
    },
    [commit],
  )
  useEffect(() => () => clearTimeout(timer.current), [])

  const addCoins = useCallback((n) => n > 0 && commit({ ...ref.current, coins: ref.current.coins + n }), [commit])
  const reset = useCallback(() => commit(FRESH), [commit])
  const level = Math.floor(player.xp / 100) + 1
  return { player, award, addCoins, reset, toast, level, rank: RANKS[Math.min(level, RANKS.length) - 1] }
}
