import { Component, computed, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GameStateService } from '../../services/game-state.service';
import { CsvParserService } from '../../services/csv-parser.service';

@Component({
  selector: 'app-setup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './setup.component.html',
  styleUrls: ['./setup.component.css']
})
export class SetupComponent implements OnInit {
  playerNames = signal<string[]>(['']);
  csvContent: string = '';
  csvLoaded = signal<boolean>(false);
  errorMessage = '';
  csvFileName = '';

  public canGameStart = computed(() => {
    this.playerNames();
    this.csvLoaded();
    let ret = this.playerNames().filter(p => p?.trim())?.length <= 0 || !this.csvLoaded();
    console.log("game can start? ", !ret)
    return ret
  })

  constructor(
    private gameStateService: GameStateService,
    private csvParserService: CsvParserService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Reset game state when entering setup
    this.gameStateService.reset();
  }

  addPlayer(): void {
    this.playerNames.update(prev => {
      prev.push('')
      return prev;
    });
  }

  removePlayer(index: number): void {
    if (this.playerNames().length > 1) {
      this.playerNames.update(prev => {
        prev.splice(index, 1);
        return prev;
      });
    }
  }

  onCsvSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    this.csvFileName = file.name;
    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        this.csvContent = e.target?.result as string;
        // Validate CSV by parsing it
        const gameData = this.csvParserService.parseCsv(this.csvContent);
        console.log("gamedata: ", gameData);
        if (gameData.jeopardyCategories.length === 0 || gameData.doubleJeopardyCategories.length === 0) {
          this.errorMessage = 'CSV file must have both Jeopardy and Double Jeopardy sections';
          this.csvLoaded.set(false);
          return;
        }
        if (gameData.jeopardyCategories.some(cat => cat.questions.length === 0)) {
          console.log("categories: ", gameData.jeopardyCategories )
          this.errorMessage = 'All Jeopardy categories must have questions';
          this.csvLoaded.set(false);
          return;
        }
        if (gameData.doubleJeopardyCategories.some(cat => cat.questions.length === 0)) {
          this.errorMessage = 'All Double Jeopardy categories must have questions';
          this.csvLoaded.set(false);
          return;
        }
        this.csvLoaded.set(true);
        this.errorMessage = '';
      } catch (error) {
        this.errorMessage = 'Error parsing CSV: ' + (error instanceof Error ? error.message : String(error));
        this.csvLoaded.set(false);
      }
    };

    reader.readAsText(file);
  }

  updatePlayerName(index: number, event: Event): void {
    const input = event.target as HTMLInputElement;
    const names = [...this.playerNames()];
    names[index] = input.value;
    this.playerNames.set(names); // or however you're updating your signal
  }

  startGame(): void {
    const validPlayerNames = this.playerNames()
      .map(name => name.trim())
      .filter(name => name.length > 0);

    if (validPlayerNames.length === 0) {
      this.errorMessage = 'Please add at least one player';
      return;
    }

    if (!this.csvLoaded) {
      this.errorMessage = 'Please upload a valid CSV file';
      return;
    }

    try {
      const gameData = this.csvParserService.parseCsv(this.csvContent);
      this.gameStateService.initializePlayers(validPlayerNames);
      this.gameStateService.setCategories(
        gameData.jeopardyCategories,
        gameData.doubleJeopardyCategories,
        gameData.finalJeopardyQuestion
      );
      this.router.navigate(['/game']);
    } catch (error) {
      this.errorMessage = 'Error starting game: ' + (error instanceof Error ? error.message : String(error));
    }
  }
}
