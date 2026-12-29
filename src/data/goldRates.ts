import type { GoldRateTable } from '@/types';

/**
 * Manually maintained reference gold rates.
 *
 * Do NOT present these values as live market rates. Replace null values
 * only with verified daily reference figures supplied by the business.
 */
export const goldRatesData: GoldRateTable = {
  sourceNotice:
    'Indicative reference rates are maintained manually and are not live market feeds. Final valuation is confirmed in person after purity testing.',
  lastUpdatedLabel: '[LAST UPDATED DATE — TO BE PROVIDED]',
  entries: [
    {
      purity: '24K',
      label: '24 Karat (99.9% Purity)',
      ratePerGramInr: null,
      note: 'Rate per gram awaiting client input',
    },
    {
      purity: '22K',
      label: '22 Karat (91.6% Purity)',
      ratePerGramInr: null,
      note: 'Rate per gram awaiting client input',
    },
    {
      purity: '18K',
      label: '18 Karat (75.0% Purity)',
      ratePerGramInr: null,
      note: 'Rate per gram awaiting client input',
    },
  ],
};
