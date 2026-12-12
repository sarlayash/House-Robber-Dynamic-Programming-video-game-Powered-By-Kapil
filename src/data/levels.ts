import { DPSolution, DPStep, GameLevel, LootTier } from '../types/game';

export const GAME_LEVELS: GameLevel[] = [
  {
    id: 1,
    name: 'Suburban Lane',
    neighborhood: 'Sample Street 01',
    houses: [5, 3, 4, 11, 2],
    xpReward: 100,
    difficulty: 'Warmup',
    streetHint: 'A greedy thief grabs House 1 (5), House 3 (4), and House 5 (2) for 11. Can skipping House 3 unlock a bigger vault?',
    placementInsight: {
      conceptTitle: 'Why Greedy Fails & Optimal Substructure Begins',
      recurrence: 'dp[i] = max(dp[i - 1], dp[i - 2] + houses[i])',
      interviewTakeaway:
        'In technical interviews, picking the largest immediate neighbor or alternating odd/even houses (5 + 4 + 2 = 11) fails when a high-value node sits across a gap (5 + 11 = 16). Dynamic Programming evaluates both "Skip" and "Rob" choices at every house.',
      companyPatterns: 'Asked in Amazon, Flipkart, and TCS Digital coding rounds as the foundational 1D DP warm-up.',
      complexityNote: 'O(N) time and O(1) auxiliary space replaces O(2^N) exponential recursion.'
    }
  },
  {
    id: 2,
    name: 'Oakwood Avenue',
    neighborhood: 'Sample Street 02',
    houses: [6, 7, 1, 3, 8, 2],
    xpReward: 150,
    difficulty: 'Intermediate',
    streetHint: 'Notice you can skip more than one consecutive house when a larger payday awaits further down the block.',
    placementInsight: {
      conceptTitle: 'Multi-Gap Decisions & Multiple Optimal Paths',
      recurrence: 'dp[i] = max(dp[i - 1], dp[i - 2] + houses[i])',
      interviewTakeaway:
        'Optimal non-adjacent subsets do not have to follow strict index parity (0, 2, 4 or 1, 3, 5). Sometimes skipping two houses in a row (House 2 -> House 5: 7 + 8 = 15, or 6 + 1 + 8 = 15) yields the true maximum.',
      companyPatterns: 'Directly transfers to "Maximum Sum of Non-Adjacent Elements" and "Stickler Thief" in GeeksforGeeks & LeetCode.',
      complexityNote: 'Tracks only two rolling variables (prev1, prev2) instead of storing a full DP array.'
    }
  },
  {
    id: 3,
    name: 'Velvet Boulevard',
    neighborhood: 'Midtown Vaults',
    houses: [2, 7, 9, 3, 1, 8, 4],
    xpReward: 200,
    difficulty: 'Tactical',
    streetHint: 'Compare starting at House 1 + House 3 against starting at House 2. Watch how House 6 anchors the endgame.',
    placementInsight: {
      conceptTitle: 'Overlapping Subproblems & Memoization Thinking',
      recurrence: 'dp[i] = max(dp[i - 1], dp[i - 2] + houses[i])',
      interviewTakeaway:
        'Naive top-down recursion recomputes f(i - 2) and f(i - 3) millions of times as N grows to 100+. Caching each house subproblem cuts overlapping branches down to a single linear pass.',
      companyPatterns: 'Tests your ability to convert recursive decision trees into bottom-up iterative tables in Microsoft and Adobe interviews.',
      complexityNote: 'Guarantees zero Time Limit Exceeded (TLE) errors up to constraints N <= 10^5.'
    }
  },
  {
    id: 4,
    name: 'Goldbrick District',
    neighborhood: 'Financial Row',
    houses: [10, 4, 12, 15, 3, 9, 14, 5],
    xpReward: 250,
    difficulty: 'Advanced',
    streetHint: 'A tempting 12 sits right next to 15. Look carefully at whether pairing 10 + 15 + 14 beats taking 12.',
    placementInsight: {
      conceptTitle: 'Resisting Local Maxima with State Transitions',
      recurrence: 'dp[i] = max(dp[i - 1], dp[i - 2] + houses[i])',
      interviewTakeaway:
        'This pattern appears whenever picking an item imposes a cooldown or neighborhood lock: Delete & Earn, Max Subsequence Sum, and Best Time to Buy/Sell Stock with Cooldown all share this exact DP state transition.',
      companyPatterns: 'Frequently tested at Google, Atlassian, and Goldman Sachs under disguised business constraints (task scheduling with cooldowns).',
      complexityNote: 'Recognize the "take or skip with adjacency constraint" signature within 60 seconds in interviews.'
    }
  },
  {
    id: 5,
    name: 'Sovereign Row',
    neighborhood: 'Master Citadel',
    houses: [8, 12, 5, 16, 4, 11, 18, 6, 13, 7],
    xpReward: 350,
    difficulty: 'Master',
    streetHint: 'Ten fortified estates line the final street. Trace left-to-right like a DP array—carry your running best forward.',
    placementInsight: {
      conceptTitle: 'Space-Compressed DP & Circular/Tree Extensions',
      recurrence: 'curr = max(prev1, prev2 + houses[i]); prev2 = prev1; prev1 = curr',
      interviewTakeaway:
        'Once you master 1D linear DP, you are ready for the classic follow-up questions interviewers ask live: House Robber II (circular street: max(rob(0..n-2), rob(1..n-1))) and House Robber III (Tree DP returning [robNode, skipNode]).',
      companyPatterns: 'Final-round placement differentiator at product companies (Uber, Amazon, Intuit, Razorpay) when asked to optimize space to O(1).',
      complexityNote: 'Final Mastery: O(N) Time · O(1) Space · 100% Optimal Substructure.'
    }
  }
];

export const TOTAL_POSSIBLE_XP = GAME_LEVELS.reduce((sum, lvl) => sum + lvl.xpReward, 0);

export function getLootTier(amount: number): LootTier {
  if (amount >= 12) return 'gold';
  if (amount >= 6) return 'cash';
  return 'coins';
}

export function solveHouseRobber(houses: number[]): DPSolution {
  const n = houses.length;
  if (n === 0) {
    return { maxLoot: 0, optimalIndices: [], dpSteps: [] };
  }

  const dp: number[] = new Array(n).fill(0);
  const chosen: boolean[] = new Array(n).fill(false);
  const dpSteps: DPStep[] = [];

  for (let i = 0; i < n; i++) {
    const skipValue = i >= 1 ? dp[i - 1] : 0;
    const robValue = (i >= 2 ? dp[i - 2] : 0) + houses[i];

    if (robValue > skipValue) {
      dp[i] = robValue;
      chosen[i] = true;
      dpSteps.push({
        index: i,
        houseValue: houses[i],
        skipValue,
        robValue,
        bestAtIndex: robValue,
        decision: 'ROB'
      });
    } else {
      dp[i] = skipValue;
      chosen[i] = false;
      dpSteps.push({
        index: i,
        houseValue: houses[i],
        skipValue,
        robValue,
        bestAtIndex: skipValue,
        decision: 'SKIP'
      });
    }
  }

  // Backtrack exact optimal indices
  const optimalIndices: number[] = [];
  let idx = n - 1;
  while (idx >= 0) {
    const skipVal = idx >= 1 ? dp[idx - 1] : 0;
    const robVal = (idx >= 2 ? dp[idx - 2] : 0) + houses[idx];
    if (robVal >= skipVal && chosen[idx]) {
      optimalIndices.push(idx);
      idx -= 2;
    } else {
      idx -= 1;
    }
  }
  optimalIndices.reverse();

  return {
    maxLoot: dp[n - 1],
    optimalIndices,
    dpSteps
  };
}
