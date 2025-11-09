# Separate Questions for Each Round - Update Summary

## What Changed

The Jeopardy game now supports **completely different question sets** for Jeopardy and Double Jeopardy rounds. This is how the real game show works!

## CSV Format Update

The CSV file now requires **TWO separate sections** separated by a "DOUBLE JEOPARDY" line:

### Example Structure:
```
JEOPARDY SECTION (Lines 1-6)
Science,History,Sports,Literature,Geography
$100,"Q: What is H2O?|A: Water",...
$200,"Q: Symbol for gold?|A: Au",...
$300,"Q: Speed of light?|A: 300,000 km/s",...
$400,"Q: Largest planet?|A: Jupiter",...
$500,"Q: Photosynthesis|A: How plants make energy",...

DOUBLE JEOPARDY (Separator Line)

DOUBLE JEOPARDY SECTION (Lines 8-12)
Science,History,Sports,Literature,Geography
$200,"Q: Symbol for silver?|A: Ag",...
$400,"Q: Three states of matter?|A: Solid, liquid, gas",...
$600,"Q: Chemical bonding?|A: Force holding atoms",...
$800,"Q: Smallest unit of life?|A: Cell",...
$1000,"Q: Study of heredity?|A: Genetics",...
```

### Key Differences:

| Aspect | Jeopardy | Double Jeopardy |
|--------|----------|-----------------|
| **Values** | $100-$500 | $200-$1000 |
| **Questions** | One set | Completely different set |
| **Categories** | Your choice | Can be same or different |
| **Difficulty** | Normal | Generally higher |

## Implementation Details

### CSV Parser (`csv-parser.service.ts`)
- Split CSV into two sections at "DOUBLE JEOPARDY" line
- Returns `GameData` with `jeopardyCategories` and `doubleJeopardyCategories`
- Each section parsed independently

### Game State Service (`game-state.service.ts`)
- Stores both round's categories separately
- When `nextRound()` is called during Jeopardy→Double Jeopardy transition:
  - Updates round to `DOUBLE_JEOPARDY`
  - Loads completely different category/question set
  - No need to reset - new categories are fresh

### Setup Component (`setup.component.ts`)
- Validates both sections exist in CSV
- Passes both sets to game state during initialization

### Game Component (`game.component.ts`)
- No changes needed - automatically displays correct categories per round
- The categories observable updates when round changes

## Gameplay Flow

### Round 1: Jeopardy
```
Load CSV
↓
Parse JEOPARDY section
↓
Display 5 categories with different questions at $100-$500
↓
All questions answered
↓
Click "Proceed to Double Jeopardy"
```

### Round 2: Double Jeopardy
```
nextRound() called
↓
Categories updated to DOUBLE JEOPARDY section
↓
Display 5 categories with COMPLETELY DIFFERENT questions at $200-$1000
↓
All questions answered
↓
Click "Proceed to Final Jeopardy"
```

### Round 3: Final Jeopardy
```
Navigate to Final Jeopardy page
↓
Host enters custom question
↓
Betting and response phases
↓
Winner announced
```

## Example: Full Game

### Jeopardy Round - Science Category:
- $100: "What is H2O?" → "Water"
- $200: "Symbol for gold?" → "Au"
- $300: "Speed of light?" → "300,000 km/s"
- $400: "Largest planet?" → "Jupiter"
- $500: "Photosynthesis?" → "How plants make energy"

### Double Jeopardy Round - Science Category (COMPLETELY DIFFERENT!):
- $200: "Symbol for silver?" → "Ag"
- $400: "Three states of matter?" → "Solid, liquid, gas"
- $600: "Chemical bonding?" → "Force holding atoms"
- $800: "Smallest unit of life?" → "Cell"
- $1000: "Study of heredity?" → "Genetics"

## Using the New Format

### When Creating Your CSV:

1. **Create Jeopardy questions** ($100-$500 per category)
2. **Add separator line**: Type "DOUBLE JEOPARDY"
3. **Create Double Jeopardy questions** ($200-$1000 per category)
   - Same categories or different - your choice!
   - These MUST be different questions from Jeopardy round
   - Higher difficulty recommended since values are higher

### Validation:
The system will reject CSVs that:
- Don't have a "DOUBLE JEOPARDY" separator
- Have empty category sections
- Have categories without questions

## Benefits of This Approach

✅ **Authentic Jeopardy Experience** - Real show has different questions each round
✅ **No Memorization Advantage** - Players can't simply repeat answers
✅ **Dynamic Gameplay** - Fresh content keeps game engaging
✅ **Flexible Categories** - Can use same or different categories per round
✅ **Value Progression** - Double Jeopardy naturally has higher stakes

## Backward Compatibility

The old format (single section) is **no longer supported**. You must update your CSV files to include both sections.

To convert old CSVs:
1. Keep your original questions as the JEOPARDY section
2. Create new questions for DOUBLE JEOPARDY section
3. Add "DOUBLE JEOPARDY" separator line between them

## Files Modified

- `src/app/services/csv-parser.service.ts` - Added two-section parsing
- `src/app/services/game-state.service.ts` - Store both round categories
- `src/app/pages/setup/setup.component.ts` - Validate both sections
- `src/app/pages/setup/setup.component.html` - Updated help text
- `README.md` - Updated CSV format documentation
- `example.csv` - New example with both sections
