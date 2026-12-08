import type { CertPack } from '../../core/types'
import { domainsPart1 } from './domains-part1'
import { domainsPart2 } from './domains-part2'
import { ccdvFFlashcards } from './flashcards'
import { ccdvFMeta } from './meta'
import { questionsPart1 } from './questions-1'
import { questionsPart2 } from './questions-2'
import { questionsPart3 } from './questions-3'
import { questionsPart4 } from './questions-4'
import { questionsPart5 } from './questions-5'

export const ccdvFPack: CertPack = {
  meta: ccdvFMeta,
  domains: [...domainsPart1, ...domainsPart2].sort((a, b) => a.order - b.order),
  questions: [
    ...questionsPart1,
    ...questionsPart2,
    ...questionsPart3,
    ...questionsPart4,
    ...questionsPart5,
  ],
  flashcards: ccdvFFlashcards,
}
