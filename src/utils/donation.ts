export type CauseId = 'food' | 'cold';

export interface ImpactBreakdownItem {
  label: string;
  quantity: string;
  detail: string;
}

export interface ImpactResult {
  cause: CauseId;
  amount: number;
  tierIndex: number;
  totalTiers: number;
  tierName: string;
  /** Subtle scale between 0.96 and 1.03 so dragging feels continuously responsive */
  visualScale: number;
  primaryMetric: string;
  secondaryMetric: string;
  breakdown: ImpactBreakdownItem[];
}

export interface CauseTierAsset {
  src: string;
  alt: string;
  label: string;
  minAmount: number;
}

export interface CauseConfig {
  id: CauseId;
  shortLabel: string;
  title: string;
  headline: string;
  subtitle: string;
  unitCost: number;
  minSlider: number;
  maxSlider: number;
  stepSlider: number;
  defaultAmount: number;
  presets: number[];
  causaleSuffix: string;
  tiers: CauseTierAsset[];
  transparencyNote: string;
  accentHex: string;
  accentSoftHex: string;
  accentTrackHex: string;
}

export const TEAM_LOGO_PATH =
  '/assets/aistudio/49971eeaac45bc94f75b141aea00d75533915e9f-e1763395355534_d02f893a.jpg';

export const BANK_DETAILS = {
  iban: 'IT85E0623001653000044757053',
  recipient: 'Team Sadaqa',
  baseCausale: 'Donazione Team Sadaqa',
} as const;

export const MAX_CUSTOM_DONATION = 10000;

export const CAUSE_CONFIGS: Record<CauseId, CauseConfig> = {
  food: {
    id: 'food',
    shortLabel: 'Pasti e Cibo',
    title: 'Emergenza Alimentare',
    headline: 'Dona pasti caldi con trasparenza.',
    subtitle: 'Con 1,25 € offri 1 pasto completo, fresco e dignitoso.',
    unitCost: 1.25,
    minSlider: 1.25,
    maxSlider: 60,
    stepSlider: 1.25,
    defaultAmount: 10,
    presets: [5, 10, 20, 40],
    causaleSuffix: 'Pasti',
    tiers: [
      {
        src: '/assets/aistudio/0_0bac99e3.png',
        alt: 'Illustrazione di un panino fresco e nutriente',
        label: 'Pasto singolo',
        minAmount: 1.25,
      },
      {
        src: '/assets/aistudio/5_12dd3e70.png',
        alt: 'Illustrazione di un piatto con panini, succo d’arancia e acqua',
        label: 'Pasti per più persone',
        minAmount: 5,
      },
      {
        src: '/src/assets/images/food_inter_10_1796384325948.jpg',
        alt: 'Illustrazione di un vassoio ricco con panini, frutta fresca, acqua e succhi',
        label: 'Vassoio condiviso',
        minAmount: 10,
      },
      {
        src: '/assets/aistudio/20_fd4d1626.png',
        alt: 'Illustrazione di una grande tavola con panini, frutta, acqua e barrette',
        label: 'Tavola solidale',
        minAmount: 20,
      },
      {
        src: '/src/assets/images/food_inter_25_1796384325791.jpg',
        alt: 'Illustrazione di panini impilati su tagliere con bevande e frutta di stagione',
        label: 'Sostegno di gruppo',
        minAmount: 25,
      },
      {
        src: '/assets/aistudio/30_de49c71f.png',
        alt: 'Illustrazione di una piramide di pasti con bottiglie, frutta e snack',
        label: 'Distribuzione serale',
        minAmount: 30,
      },
      {
        src: '/assets/aistudio/40__8ef11738.png',
        alt: 'Illustrazione di una grande piramide comunitaria di pasti, cesti di frutta e bevande',
        label: 'Grande distribuzione comunitaria',
        minAmount: 40,
      },
    ],
    transparencyNote:
      'Tutti i pasti sono forniti da Team Sadaqa in modo totalmente trasparente e rispettando i precetti islamici.',
    accentHex: '#0284C7',
    accentSoftHex: '#F0F9FF',
    accentTrackHex: '#0284C7',
  },
  cold: {
    id: 'cold',
    shortLabel: 'Emergenza Freddo',
    title: 'Protezione dal Freddo',
    headline: 'Porta calore e riparo contro il gelo.',
    subtitle: 'Guanti, cappelli, coperte termiche, giacche e sacchi a pelo.',
    unitCost: 5,
    minSlider: 2.5,
    maxSlider: 60,
    stepSlider: 2.5,
    defaultAmount: 15,
    presets: [5, 15, 30, 60],
    causaleSuffix: 'Emergenza Freddo',
    tiers: [
      {
        src: '/src/assets/images/cold_step_1_1796384321130.jpg',
        alt: 'Illustrazione di un cappello di lana, guanti invernali e bevanda calda',
        label: 'Kit calore base',
        minAmount: 2.5,
      },
      {
        src: '/src/assets/images/cold_step_2_1796384320926.jpg',
        alt: 'Illustrazione di una coperta calda, sciarpa, cappello, guanti, calze e thermos',
        label: 'Kit protezione notte',
        minAmount: 10,
      },
      {
        src: '/src/assets/images/cold_step_3_1796384323665.jpg',
        alt: 'Illustrazione di giacche imbottite, sacco a pelo termico, coperte, scarponi e thermos',
        label: 'Equipaggiamento invernale completo',
        minAmount: 20,
      },
      {
        src: '/src/assets/images/cold_step_4_1796384325481.jpg',
        alt: 'Illustrazione di una grande scorta comunitaria di giacche, coperte, sacchi a pelo e indumenti caldi',
        label: 'Scorta invernale comunitaria',
        minAmount: 35,
      },
    ],
    transparencyNote:
      'Tutti i kit contro il freddo sono distribuiti da Team Sadaqa in modo totalmente trasparente e rispettando i precetti islamici.',
    accentHex: '#2563EB',
    accentSoftHex: '#EFF6FF',
    accentTrackHex: '#2563EB',
  },
};

export const ALL_ILLUSTRATION_PATHS: string[] = [
  TEAM_LOGO_PATH,
  ...CAUSE_CONFIGS.food.tiers.map((t) => t.src),
  ...CAUSE_CONFIGS.cold.tiers.map((t) => t.src),
];

/**
 * Deterministic Italian currency formatter (e.g., 10 -> "10,00 €", 1250.5 -> "1.250,50 €").
 */
export function formatEuro(amount: number): string {
  const safe = Number.isFinite(amount) && amount >= 0 ? amount : 0;
  const fixed = safe.toFixed(2);
  const [intPart, decPart] = fixed.split('.');
  const withThousands = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  return `${withThousands},${decPart} €`;
}

/**
 * Parses a custom user-entered euro string (accepts comma or dot).
 * Returns null if invalid or out of bounds.
 */
export function parseAmountInput(
  raw: string,
  minAmount: number,
  maxAmount: number = MAX_CUSTOM_DONATION
): number | null {
  const cleaned = raw.trim().replace(/[€\s]/g, '').replace(',', '.');
  if (!cleaned || !/^\d+(\.\d{0,2})?$/.test(cleaned)) {
    return null;
  }
  const value = Number.parseFloat(cleaned);
  if (!Number.isFinite(value) || value < minAmount || value > maxAmount) {
    return null;
  }
  return Math.round(value * 100) / 100;
}

/**
 * Computes progressive, tangible real-world impact for a donation amount and cause.
 * Guarantees meaningful positive impact (never displays "0 pasti").
 */
export function calculateImpact(cause: CauseId, rawAmount: number): ImpactResult {
  const config = CAUSE_CONFIGS[cause];
  const amount = Math.max(
    config.minSlider,
    Number.isFinite(rawAmount) ? rawAmount : config.defaultAmount
  );

  // Determine highest matching tier index across any number of tiers
  let tierIndex = 0;
  for (let i = 0; i < config.tiers.length; i++) {
    if (amount >= config.tiers[i].minAmount - 0.0001) {
      tierIndex = i;
    }
  }

  const totalTiers = config.tiers.length;
  const tierMin = config.tiers[tierIndex].minAmount;
  const tierMax =
    tierIndex < totalTiers - 1
      ? config.tiers[tierIndex + 1].minAmount
      : config.maxSlider;
  const intraProgress = Math.max(
    0,
    Math.min(1, (amount - tierMin) / Math.max(1, tierMax - tierMin))
  );
  const visualScale = Number((0.96 + intraProgress * 0.06).toFixed(3));

  if (cause === 'food') {
    const meals = Math.max(1, Math.floor((amount + 0.0001) / config.unitCost));
    const mealWord = meals === 1 ? 'pasto' : 'pasti';
    const peopleFullDay = Math.floor(meals / 2);
    const secondaryMetric =
      meals === 1
        ? 'Nutrimento immediato per 1 persona'
        : meals < 6
          ? `Sostegno alimentare diretto per ${meals} persone`
          : peopleFullDay === 1
            ? '1 giornata alimentare completa per una persona'
            : `Copre ${peopleFullDay} giornate alimentari complete`;

    const breakdown: ImpactBreakdownItem[] = [
      {
        label: meals === 1 ? 'Pasto completo e nutriente' : 'Pasti completi preparati',
        quantity: `${meals}×`,
        detail: '1,25 € ciascuno, ingredienti freschi e halal',
      },
      {
        label: meals === 1 ? 'Acqua e frutto di stagione' : 'Acqua fresca e frutta',
        quantity: `${meals}×`,
        detail: 'Idratazione e vitamine inclusi nella consegna',
      },
      {
        label: meals >= 8 ? 'Pacchi famiglia equivalenti' : 'Distribuzione diretta',
        quantity: meals >= 8 ? `${Math.floor(meals / 8)}×` : '100%',
        detail:
          meals >= 8
            ? 'Sostegno concreto per interi nuclei in difficoltà'
            : 'Consegnato direttamente sul territorio dai volontari',
      },
    ];

    return {
      cause,
      amount,
      tierIndex,
      totalTiers,
      tierName: config.tiers[tierIndex].label,
      visualScale,
      primaryMetric: `${meals} ${mealWord}`,
      secondaryMetric,
      breakdown,
    };
  }

  // Cause: 'cold' (Emergenza Freddo)
  const sleepingBags = Math.floor(amount / 30);
  const remainderAfterBags = amount - sleepingBags * 30;
  const thermalBlankets = Math.floor(remainderAfterBags / 15);
  const remainderAfterBlankets = remainderAfterBags - thermalBlankets * 15;
  const woolKits = Math.floor(remainderAfterBlankets / 5);
  const remainderAfterWool = remainderAfterBlankets - woolKits * 5;
  const hotDrinks = Math.max(
    sleepingBags === 0 && thermalBlankets === 0 && woolKits === 0 ? 1 : 0,
    Math.floor((remainderAfterWool + 0.0001) / 2.5)
  );

  const totalWarmDrinksEquivalent = Math.max(1, Math.floor((amount + 0.0001) / 2.5));
  const peopleProtected = Math.max(1, sleepingBags * 2 + thermalBlankets + woolKits);

  let primaryMetric: string;
  if (sleepingBags >= 2) {
    primaryMetric = `${sleepingBags} sacchi a pelo e giacche termiche`;
  } else if (sleepingBags === 1 && thermalBlankets >= 1) {
    primaryMetric = '1 sacco a pelo + 1 coperta termica';
  } else if (sleepingBags === 1) {
    primaryMetric = '1 sacco a pelo invernale completo';
  } else if (thermalBlankets >= 1) {
    primaryMetric =
      woolKits >= 1
        ? `1 coperta termica + ${woolKits} kit lana`
        : '1 coperta termica pesante';
  } else if (woolKits >= 1) {
    primaryMetric =
      woolKits === 1 ? '1 kit lana (cappello e guanti)' : `${woolKits} kit lana completi`;
  } else {
    primaryMetric =
      hotDrinks === 1 ? '1 bevanda calda e scaldamani' : `${hotDrinks} kit bevande calde`;
  }

  const secondaryMetric =
    peopleProtected === 1
      ? 'Protezione immediata dal gelo per 1 persona'
      : `Calore e riparo concreto per ${peopleProtected} persone`;

  const breakdown: ImpactBreakdownItem[] = [];
  if (sleepingBags > 0) {
    breakdown.push({
      label: sleepingBags === 1 ? 'Sacco a pelo termico (-10°C)' : 'Sacchi a pelo termici (-10°C)',
      quantity: `${sleepingBags}×`,
      detail: 'Isolamento notturno contro gelo e umidità',
    });
  }
  if (thermalBlankets > 0) {
    breakdown.push({
      label: thermalBlankets === 1 ? 'Coperta termica pesante' : 'Coperte termiche pesanti',
      quantity: `${thermalBlankets}×`,
      detail: 'Protezione calda per le notti rigide',
    });
  }
  if (woolKits > 0) {
    breakdown.push({
      label: woolKits === 1 ? 'Kit lana (cappello, guanti, calze)' : 'Kit lana completi',
      quantity: `${woolKits}×`,
      detail: 'Indumenti invernali nuovi per mani, capo e piedi',
    });
  }
  breakdown.push({
    label: 'Bevande calde e scaldamani',
    quantity: `${hotDrinks > 0 ? hotDrinks : totalWarmDrinksEquivalent}×`,
    detail:
      hotDrinks > 0
        ? 'Tè caldo e conforto immediato durante le uscite serali'
        : 'Equivalente in bevande calde distribuite sul campo',
  });

  const finalBreakdown = breakdown.slice(0, 3);
  if (finalBreakdown.length < 2) {
    finalBreakdown.push({
      label: 'Consegna diretta serale',
      quantity: '100%',
      detail: 'Volontari Team Sadaqa sul campo ogni settimana',
    });
  }

  return {
    cause,
    amount,
    tierIndex,
    totalTiers,
    tierName: config.tiers[tierIndex].label,
    visualScale,
    primaryMetric,
    secondaryMetric,
    breakdown: finalBreakdown,
  };
}

/**
 * Builds a clean, bank-compatible reference (causale) personalized to cause and optional Dua.
 */
export function buildCausale(
  cause: CauseId,
  includeDua: boolean,
  duaNote: string,
  usePersonalized: boolean = true
): string {
  if (!usePersonalized) {
    return BANK_DETAILS.baseCausale;
  }

  const suffix = CAUSE_CONFIGS[cause].causaleSuffix;
  let result = `${BANK_DETAILS.baseCausale} - ${suffix}`;

  if (includeDua) {
    const cleanNote = duaNote
      .trim()
      .replace(/[^\p{L}\p{N}\s.,'-]/gu, '')
      .replace(/\s+/g, ' ');
    result += cleanNote ? ` (Dua: ${cleanNote})` : ' (con Dua)';
  }

  return result.slice(0, 120);
}

/**
 * Formats all bank transfer details for one-tap clipboard copy.
 */
export function buildCopyAllText(amount: number, causale: string): string {
  return [
    `IBAN: ${BANK_DETAILS.iban}`,
    `Destinatario: ${BANK_DETAILS.recipient}`,
    `Importo: ${formatEuro(amount)}`,
    `Causale: ${causale}`,
  ].join('\n');
}
