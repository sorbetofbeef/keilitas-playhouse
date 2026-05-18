//  @ts-check

import { tanstackConfig } from '@tanstack/eslint-config'

for (const section of tanstackConfig) {
  if (section.name === 'tanstack/javascript') {
    section.rules = {
      ...section.rules,
      '@typescript-eslint/naming-convention': [
        'error',
        {
          selector: 'typeParameter',
          format: ['PascalCase'],
          leadingUnderscore: 'forbid',
          trailingUnderscore: 'forbid',
          custom: {
            regex: '^([A-Z]|[A-Z][A-Z][A-Za-z]+)$',
            match: true,
          },
        },
      ],
    }
  }
}

export default [...tanstackConfig]
