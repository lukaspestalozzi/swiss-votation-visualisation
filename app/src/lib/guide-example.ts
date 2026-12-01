// The guide's example (spec reading-guide, "The example"; design of rewrite-reading-guide,
// decisions 4 and 5): the CO2 law of 2021-06-13, id 6440, with only the municipalities where at
// most 19.20% of the residents are 65 or older. The guide's link opens the vote's page with this
// selection after `#`; guide-example.test.ts recomputes the figures the texts state.
export const GUIDE_EXAMPLE = { vote: 6440, selection: 'age-65=-19.20' } as const;
