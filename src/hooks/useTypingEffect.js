
import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export function useTypingEffect(words) {
  const reduceMotion = useReducedMotion()

  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    if (!words.length || reduceMotion) return

    const currentWord = words[wordIndex]

    let timeout

    if (!isDeleting && text === currentWord) {
      timeout = setTimeout(() => {
        setIsDeleting(true)
      }, 1800)
    } else if (isDeleting && text === '') {
      timeout = setTimeout(() => {
        setIsDeleting(false)

        setWordIndex((previousIndex) =>
          (previousIndex + 1) % words.length
        )
      }, 300)
    } else {
      timeout = setTimeout(() => {
        setText(
          currentWord.substring(
            0,
            text.length + (isDeleting ? -1 : 1)
          )
        )
      }, isDeleting ? 45 : 90)
    }

    return () => clearTimeout(timeout)
  }, [text, wordIndex, isDeleting, words, reduceMotion])

  return reduceMotion ? words[0] || '' : text
}
