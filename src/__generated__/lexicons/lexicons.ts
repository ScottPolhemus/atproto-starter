/**
 * GENERATED CODE - DO NOT MODIFY
 */
import { LexiconDoc, Lexicons } from '@atproto/lexicon'

export const schemaDict = {
  'UsPolhemAtproto-starterPost': {
    lexicon: 1,
    id: 'us.polhem.atproto-starter.post',
    defs: {
      main: {
        type: 'record',
        description: 'Record describing a simple text post.',
        key: 'tid',
        record: {
          type: 'object',
          required: ['content', 'createdAt'],
          properties: {
            content: {
              type: 'string',
              maxLength: 100000,
            },
            createdAt: {
              type: 'string',
              format: 'datetime',
            },
          },
        },
      },
    },
  },
} as const satisfies Record<string, LexiconDoc>

export const schemas = Object.values(schemaDict)
export const lexicons: Lexicons = new Lexicons(schemas)
export const ids = {
  'UsPolhemAtproto-starterPost': 'us.polhem.atproto-starter.post',
}
