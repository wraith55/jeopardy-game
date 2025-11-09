# Jeopardy Game Round Structure

## Game Flow Overview

The Jeopardy game now follows the complete three-round structure:

```
Setup → Jeopardy Round (Full Board) → Double Jeopardy Round (Full Board Reset) → Final Jeopardy → Results
```

## Round Details

### Round 1: Jeopardy
- **Value Range**: $100 - $500 per question
- **Board**: Full reset of all categories and questions
- **Duration**: Continue until all questions are answered
- **Progression**: Manual (button) or automatic (modal when complete)

### Round 2: Double Jeopardy
- **Value Range**: $200 - $1000 per question (2x multiplier)
- **Board**: **COMPLETE RESET** - All questions become unanswered again, same categories
- **Duration**: Continue until all questions are answered
- **Multiplier**: Question values are doubled automatically
- **Progression**: Similar to Round 1

### Round 3: Final Jeopardy
- **Format**: Single question with custom wagering
- **Host Enters**: Category, question, and answer
- **Player Action**: Each player places a wager (up to their current score)
- **Scoring**: Automatic score updates based on correct/incorrect responses
- **End**: Winner announcement with final standings

## Technical Implementation

### Key Changes Made:

1. **Game State Service** (`game-state.service.ts`):
   - Added `resetBoardForNextRound()` method
   - Resets all question `answered` flags to false
   - Preserves player scores across rounds

2. **Game Component** (`game.component.ts`):
   - Updated `proceedToNextRound()` method
   - Handles Jeopardy → Double Jeopardy transition with board reset
   - Handles Double Jeopardy → Final Jeopardy transition with navigation

3. **Game Template** (`game.component.html`):
   - Added round-complete modal that appears when all questions are answered
   - Dynamic button labels based on current round
   - Clear visual feedback for round transitions

4. **Game Styles** (`game.component.css`):
   - New modal styling for round completion screens
   - Prominent buttons for advancing to next round

## How Progression Works

### Automatic: Round Complete Modal
When all questions in a round are answered:
- A modal popup appears saying "[Round Name] Complete!"
- Button to proceed to next round is prominently displayed
- Host clicks to advance automatically

### Manual: Proceed Button
- "Proceed to Double Jeopardy" button visible during Jeopardy round
- "Proceed to Final Jeopardy" button visible during Double Jeopardy round
- Host can click anytime (even if questions remain unanswered)

## Player Scores

- **Preserved**: Player scores carry over between all rounds
- **Editable**: Scores can be edited at any time using the Player Score component
- **Final Round Impact**: Final Jeopardy wagers are applied to final scores

## Board Reset Behavior

When transitioning from Jeopardy to Double Jeopardy:
1. All question `answered` flags are reset to `false`
2. Player scores remain unchanged
3. Value multiplier changes from 1x to 2x
4. Same question text and answers appear
5. UI refreshes to show new board state

## Example Gameplay

1. **Jeopardy**: Players answer questions at $100-$500 values
   - Example: Correct answer to $300 question = +$300
   - Player scores: Alice $500, Bob $1200, Carol $800

2. **Double Jeopardy**: Same questions but doubled values
   - Board resets, all tiles available again
   - Example: Correct answer to $300 question = +$600 (was $300 before multiplier)
   - Player scores: Alice $1100, Bob $2400, Carol $1600

3. **Final Jeopardy**: Single question with custom wagering
   - Bob (leading) wagers $1000 - Correct = $3400
   - Alice wagers $500 - Wrong = $600
   - Carol wagers $800 - Correct = $2400
   - **Final: Bob $3400, Carol $2400, Alice $600**

## Files Modified

- `src/app/services/game-state.service.ts` - Added `resetBoardForNextRound()`
- `src/app/pages/game/game.component.ts` - Added `proceedToNextRound()` logic
- `src/app/pages/game/game.component.html` - Added round complete modal and dynamic buttons
- `src/app/pages/game/game.component.css` - Added modal styling
- `README.md` - Updated game phases documentation
