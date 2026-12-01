// src/utils/budgetPredictor.js

// Adjust SGD -> MYR as needed for your presentation
const SGD_TO_MYR = 3.35;

function parseSgdAmount(priceRange = '') {
  const match = String(priceRange).match(/SGD\s*([0-9]+(?:\.[0-9]+)?)/i);
  return match ? parseFloat(match[1]) : null;
}

function parseRmRange(priceRange = '') {
  const nums = String(priceRange).match(/([0-9]+(?:\.[0-9]+)?)/g);
  if (!nums || nums.length === 0) return null;
  const values = nums.map(Number);
  if (values.length === 1) {
    return { low: values[0], mid: values[0], high: values[0] };
  }
  const low = Math.min(...values);
  const high = Math.max(...values);
  return { low, mid: (low + high) / 2, high };
}

/**
 * Predicts MYR spend (low / expected / high) for a single chosen place
 * in the user's itinerary based on category, price fields, tags, days & pax.
 */
export function predictPlaceBudget(place, { days = 1, pax = 1 } = {}) {
  const safeDays = Math.max(1, Number(days) || 1);
  const safePax = Math.max(1, Number(pax) || 1);
  const tags = (place.tags || []).map((t) => t.toLowerCase());

  // 1. STAYS (accommodation: a1 - a6)
  if (place.category === 'accommodation') {
    const rooms = Math.max(1, Math.ceil(safePax / 2));
    // Stay nights in a multi-day itinerary are typically (days - 1), minimum 1 night
    const nights = Math.max(1, safeDays > 1 ? safeDays - 1 : 1);
    const sgd = parseSgdAmount(place.priceRange);

    let baseNightMyr;
    let basis = 'Estimated stay rate';

    if (sgd !== null) {
      baseNightMyr = sgd * SGD_TO_MYR;
      basis = `Converted from ${place.priceRange} (~RM${Math.round(baseNightMyr)}/night)`;
    } else {
      // Fallback for "Not listed" (e.g. a6 Golden Lake Muar Hotel) using rating & tags
      const hasSpaOrResort = tags.some((t) => t.includes('spa') || t.includes('resort'));
      baseNightMyr = hasSpaOrResort ? 240 : 165;
      basis = 'Estimated from stay tier & amenities';
    }

    const low = Math.round(baseNightMyr * 0.9 * rooms * nights);
    const expected = Math.round(baseNightMyr * rooms * nights);
    const high = Math.round(baseNightMyr * 1.18 * rooms * nights);

    return {
      placeId: place.id,
      name: place.name,
      category: place.category,
      low,
      expected,
      high,
      basis,
    };
  }

  // 2. EAT & DRINK (food: f1 - f13)
  if (place.category === 'food') {
    const priceStr = String(place.priceRange || '');
    const isDoubleDollar = priceStr.includes('$$');
    const isSingleDollar = !isDoubleDollar && priceStr.includes('$');
    const hasSeafoodOrGrill = tags.some(
      (t) => t.includes('seafood') || t.includes('western') || t.includes('asam pedas')
    );

    let perPersonMealMyr;
    let basis = 'Estimated meal spend';

    if (isDoubleDollar) {
      perPersonMealMyr = hasSeafoodOrGrill ? 45 : 32;
      basis = `From '$$' tier + dining tags`;
    } else if (isSingleDollar) {
      perPersonMealMyr = 15;
      basis = `From '$' local/kopitiam tier`;
    } else if (place.id === 'f12') {
      // Note mentions ~RM4 plate + drink/sides
      perPersonMealMyr = 10;
      basis = 'From listing note (~RM4/plate + drink/sides)';
    } else {
      // Unpriced food spots (f8 - f11, f13)
      perPersonMealMyr = hasSeafoodOrGrill ? 35 : 16;
      basis = 'Predicted from food category & tags';
    }

    // Assume each chosen eatery represents ~1 main visit per trip (scaled lightly if multi-day)
    const visits = Math.max(1, Math.min(safeDays, 2));
    const low = Math.round(perPersonMealMyr * 0.85 * safePax * visits);
    const expected = Math.round(perPersonMealMyr * safePax * visits);
    const high = Math.round(perPersonMealMyr * 1.25 * safePax * visits);

    return {
      placeId: place.id,
      name: place.name,
      category: place.category,
      low,
      expected,
      high,
      basis,
    };
  }

  // 3. THINGS TO DO / HERITAGE (heritage, including merged e2 & e3)
  const rmRange = parseRmRange(place.priceRange);
  if (rmRange) {
    // Ticketed/priced attraction like e2 Muar River Cruise (RM20-RM35)
    const low = Math.round(rmRange.low * safePax);
    const expected = Math.round(rmRange.mid * safePax);
    const high = Math.round(rmRange.high * safePax);

    return {
      placeId: place.id,
      name: place.name,
      category: place.category,
      low,
      expected,
      high,
      basis: `From listed fare (${place.priceRange}) × ${safePax} pax`,
    };
  }

  // Free/open heritage spots & malls (e.g. e3 Wetex Parade "Varies"):
  // Entry is typically free, with optional snacks/parking/shopping allowance
  const isMall = tags.some((t) => t.includes('shopping'));
  const low = isMall ? 15 * safePax : 0;
  const expected = isMall ? 35 * safePax : 8 * safePax;
  const high = isMall ? 80 * safePax : 20 * safePax;

  return {
    placeId: place.id,
    name: place.name,
    category: place.category,
    low,
    expected,
    high,
    basis: isMall
      ? 'Free entry; optional shopping/snack allowance'
      : 'Free/open sight; optional parking/snack buffer',
  };
}

/**
 * Aggregates predicted budgets across ALL places the user selected.
 */
export function predictItineraryBudget(selectedPlaces = [], { days = 1, pax = 1 } = {}) {
  const items = selectedPlaces.map((place) => predictPlaceBudget(place, { days, pax }));

  const totals = items.reduce(
    (acc, item) => {
      acc.low += item.low;
      acc.expected += item.expected;
      acc.high += item.high;

      if (item.category === 'accommodation') acc.byCategory.accommodation += item.expected;
      else if (item.category === 'food') acc.byCategory.food += item.expected;
      else acc.byCategory.heritage += item.expected;

      return acc;
    },
    {
      low: 0,
      expected: 0,
      high: 0,
      byCategory: {
        accommodation: 0,
        food: 0,
        heritage: 0,
      },
    }
  );

  return {
    items,
    ...totals,
  };
}