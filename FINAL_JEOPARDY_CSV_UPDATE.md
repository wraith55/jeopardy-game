# Final Jeopardy Question in CSV - Update

## What's New

You can now include the **Final Jeopardy question and answer directly in your CSV file**. No need to enter it manually during the game!

## CSV Format

Your CSV file now has **THREE sections**:

```
JEOPARDY QUESTIONS
Science,History,Sports,Literature,Geography
$100,...
$200,...
... (5 tiers)

DOUBLE JEOPARDY
Science,History,Sports,Literature,Geography
$200,...
$400,...
... (5 tiers)

FINAL JEOPARDY
World Capitals,"Q: This is the capital of France|A: Paris"
```

## Format for Final Jeopardy Section

```
FINAL JEOPARDY
CategoryName,"Q: Your question|A: Your answer"
```

**Example:**
```
FINAL JEOPARDY
World Capitals,"Q: This is the capital of France|A: Paris"
```

**Another example:**
```
FINAL JEOPARDY
World Leaders,"Q: Who was the first President of the United States?|A: George Washington"
```

## How It Works

1. **CSV Has Final Jeopardy**: Question loads automatically when you reach Final Jeopardy round
2. **CSV Missing Final Jeopardy**: Host can still enter it manually during the game
3. **Manual Override**: Host can always edit the question/answer during setup phase

## Step-by-Step Usage

1. **Create your CSV** with all three sections:
   - Jeopardy round questions
   - Double Jeopardy round questions
   - Final Jeopardy question (optional)

2. **Upload CSV** in the setup screen

3. **Go through Jeopardy and Double Jeopardy** normally

4. **Reach Final Jeopardy**:
   - If you provided it in CSV → Question loads automatically, click "Continue to Betting"
   - If not in CSV → Enter it manually

## CSV Structure Diagram

```
Line 1: Science,History,Sports,Literature,Geography
Lines 2-6: Jeopardy questions ($100-$500)
Line 7: DOUBLE JEOPARDY
Line 8: Science,History,Sports,Literature,Geography
Lines 9-13: Double Jeopardy questions ($200-$1000)
Line 14: FINAL JEOPARDY
Line 15: Category,"Q: Question|A: Answer"
```

## Example Complete CSV

```csv
Science,History,Sports,Literature,Geography
$100,"Q: What is H2O?|A: Water","Q: Who was the first president?|A: Washington","Q: Touchdown points?|A: 6","Q: Romeo and Juliet author?|A: Shakespeare","Q: Capital of France?|A: Paris"
$200,"Q: Gold symbol?|A: Au","Q: Titanic sank?|A: 1912","Q: Hockey puck?|A: Yes","Q: 1984 author?|A: Orwell","Q: Largest country?|A: Russia"
$300,"Q: Speed of light?|A: 300000 km/s","Q: WWII end?|A: 1945","Q: Basketball players?|A: 5","Q: HP first book?|A: Philosopher's Stone","Q: Longest river?|A: Nile"
$400,"Q: Largest planet?|A: Jupiter","Q: Roman emperor?|A: Augustus","Q: Tennis zero?|A: Love","Q: Shakespeare plays?|A: 37","Q: Smallest country?|A: Vatican City"
$500,"Q: Photosynthesis?|A: Plant energy process","Q: Berlin Wall?|A: 1989","Q: Olympic golds?|A: Michael Phelps","Q: Gatsby author?|A: Fitzgerald","Q: Deepest trench?|A: Mariana"
DOUBLE JEOPARDY
Science,History,Sports,Literature,Geography
$200,"Q: Silver symbol?|A: Ag","Q: Independence year?|A: 1776","Q: Baseball innings?|A: 9","Q: TKAM author?|A: Harper Lee","Q: Capital of Japan?|A: Tokyo"
$400,"Q: States of matter?|A: Solid, liquid, gas","Q: US in China?|A: Nixon","Q: Bowling perfect?|A: 300","Q: Shakespeare sonnets?|A: 154","Q: Largest desert?|A: Antarctic"
$600,"Q: Chemical bonding?|A: Force holding atoms","Q: Civil War end?|A: 1865","Q: FIFA World Cups?|A: Brazil","Q: Twain real name?|A: Samuel Clemens","Q: Second highest mountain?|A: K2"
$800,"Q: Unit of life?|A: Cell","Q: Queen Victoria reign?|A: Longest before Elizabeth II","Q: Violin strings?|A: 4","Q: Pride and Prejudice author?|A: Jane Austen","Q: Equator passes through?|A: Kenya"
$1000,"Q: Study of genes?|A: Genetics","Q: Columbus reached Americas?|A: 1492","Q: Mammal can't jump?|A: Elephant","Q: Narnia books?|A: 7","Q: Australia capital?|A: Canberra"
FINAL JEOPARDY
World Capitals,"Q: This is the capital of France|A: Paris"
```

## Benefits

✅ **No Mid-Game Typing** - Question is ready to go
✅ **Faster Gameplay** - Skip the setup phase for Final Jeopardy
✅ **Professional Feel** - Everything prepared in advance
✅ **Still Optional** - Enter manually if preferred
✅ **Easy to Change** - Edit during game if needed

## Files Changed

- `csv-parser.service.ts` - Extracts Final Jeopardy line
- `game-state.service.ts` - Stores Final Jeopardy question
- `final-jeopardy.component.ts` - Loads question from state
- `final-jeopardy.component.html` - Shows when loaded
- `final-jeopardy.component.css` - Styling for loaded question
- `setup.component.ts` - Passes Final Jeopardy to game state
- `example.csv` - Updated with Final Jeopardy example
- `README.md` - Updated documentation

## Using the Updated example.csv

The included `example.csv` now has:
- 5 categories × 5 questions in Jeopardy round
- 5 categories × 5 questions in Double Jeopardy round
- 1 Final Jeopardy question: "World Capitals" - "This is the capital of France" / "Paris"

Just use it as-is or modify the Final Jeopardy line!
