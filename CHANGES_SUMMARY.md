# Jeopardy Game - Separate Rounds Update

## Summary of Changes

Your Jeopardy game now supports **completely different questions** for Jeopardy and Double Jeopardy rounds, just like the real game show!

---

## What's New

### Before
```
Jeopardy Round
- Science $100: Q: What is H2O?
- Science $200: Q: What is gold's symbol?
- ...

↓ Proceed to Double Jeopardy

Double Jeopardy Round
- Science $200: Q: What is H2O? (SAME QUESTION!)
- Science $400: Q: What is gold's symbol? (SAME QUESTION!)
- ...
```

### After ✨
```
Jeopardy Round
- Science $100: Q: What is H2O?
- Science $200: Q: What is gold's symbol?
- ...

↓ Proceed to Double Jeopardy

Double Jeopardy Round (NEW QUESTIONS!)
- Science $200: Q: What is the atomic number of Carbon?
- Science $400: Q: How many states of matter exist?
- ...
```

---

## CSV File Format

### Simple Overview

Your CSV now needs **TWO sections**:

```
SECTION 1: JEOPARDY
Category1,Category2,Category3
$100,Question,...
$200,Question,...
...
$500,Question,...

[SEPARATOR LINE]
DOUBLE JEOPARDY

SECTION 2: DOUBLE JEOPARDY
Category1,Category2,Category3
$200,Question,...
$400,Question,...
...
$1000,Question,...
```

---

## Files Changed

| File | What Changed |
|------|--------------|
| `csv-parser.service.ts` | Now parses TWO sections from CSV |
| `game-state.service.ts` | Stores separate categories for each round |
| `setup.component.ts` | Validates both sections exist |
| `setup.component.html` | Updated instructions for new format |
| `example.csv` | Updated to show new format |
| `README.md` | Updated CSV format documentation |

---

## How It Works

### Game Flow

```
1. Upload CSV with both sections
   ↓
2. Jeopardy Round
   - Shows questions from JEOPARDY section ($100-$500)
   - Players answer questions
   - Host marks correct answers
   - Scores build up
   ↓
3. Player clicks "Proceed to Double Jeopardy"
   ↓
4. System Loads Double Jeopardy Categories
   - Switches from Jeopardy categories to Double Jeopardy categories
   - All tiles are FRESH (unanswered)
   - Different questions appear!
   ↓
5. Double Jeopardy Round
   - Shows COMPLETELY DIFFERENT questions ($200-$1000)
   - Same category names, but new content
   - Higher difficulty, higher stakes
   ↓
6. All questions answered
   ↓
7. Player clicks "Proceed to Final Jeopardy"
   ↓
8. Final Jeopardy
   - Custom question with wagering
```

---

## Validation

The system validates CSVs and requires:

✅ A "DOUBLE JEOPARDY" separator line
✅ Jeopardy section with categories and questions
✅ Double Jeopardy section with categories and questions
❌ Rejects CSVs without both sections
❌ Rejects empty category sections

---

## Questions?

### How do I create the CSV?

1. Create Jeopardy questions ($100-$500)
2. Create different Double Jeopardy questions ($200-$1000)
3. Put a line with "DOUBLE JEOPARDY" between them
4. Upload and test!

See `example.csv` for a complete working example.

### Can I use different categories for each round?

Yes! The DOUBLE JEOPARDY section can have:
- Same category names with different questions
- Completely different category names
- Your choice!

### What if I have an old CSV?

See `CSV_MIGRATION_GUIDE.md` for step-by-step instructions to convert old CSVs to the new format.

### What about Final Jeopardy?

Final Jeopardy still works the same:
- Host enters custom question during the Final Jeopardy screen
- One single question with player bets
- No CSV needed for this round

---

## Example Gameplay

### Score After Jeopardy:
- Alice: $2,100
- Bob: $2,800
- Carol: $1,200

### Double Jeopardy Round:
Different questions, higher values!
- Alice gets lucky, wins several questions
- Bob dominates early game
- Carol makes a big bet and wins a $1000 question

### Score After Double Jeopardy:
- Bob: $6,500
- Alice: $5,200
- Carol: $4,800

### Final Jeopardy:
Big wagering moment!
- Bob (leading) bets $2,000 → Correct! = $8,500
- Alice bets $3,000 → Wrong! = $2,200
- Carol bets $1,500 → Correct! = $6,300

**Winner: Bob with $8,500!** 🏆

---

## Key Features

| Feature | Details |
|---------|---------|
| **Different Questions** | Each round has completely different question content |
| **Value Progression** | Jeopardy: $100-$500, Double: $200-$1000 |
| **Fresh Board** | All tiles reset when entering new round |
| **Flexible Categories** | Same or different categories per round |
| **Score Carries Over** | Player scores kept across all rounds |
| **Real Game Feel** | Matches how the actual Jeopardy game works |

---

## Next Steps

1. **Update your CSV files** to the new format with separate sections
2. **Test with example.csv** included in the project
3. **Create your own questions** for both Jeopardy and Double Jeopardy
4. **Play and enjoy!** 🎉

---

## Documentation Files

- **README.md** - Main documentation with CSV format details
- **SEPARATE_ROUNDS_UPDATE.md** - Technical implementation details
- **CSV_MIGRATION_GUIDE.md** - How to convert old CSVs to new format
- **GAMEPLAY_EXAMPLE.md** - Detailed example of a full game
- **example.csv** - Working example file you can use as template

---

## Questions or Issues?

If something doesn't work:
1. Check that "DOUBLE JEOPARDY" separator line exists in CSV
2. Verify both Jeopardy and Double Jeopardy sections have questions
3. Check CSV format matches examples
4. Error messages from the app will indicate what's wrong

Good luck hosting your Jeopardy games! 🎮
