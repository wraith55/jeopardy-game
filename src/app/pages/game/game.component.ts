import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { GameStateService, GameRound } from '../../services/game-state.service';
import { Category, Question } from '../../services/csv-parser.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { PlayerScoreComponent } from '../../components/player-score/player-score.component';
import { QuestionDisplayComponent } from '../../components/question-display/question-display.component';

@Component({
  selector: 'app-game',
  standalone: true,
  imports: [CommonModule, PlayerScoreComponent, QuestionDisplayComponent],
  templateUrl: './game.component.html',
  styleUrls: ['./game.component.css']
})
export class GameComponent implements OnInit, OnDestroy {
  categories: Category[] = [];
  round: GameRound = GameRound.JEOPARDY;
  availableQuestions = 0;
  multiplier = 1;
  showingQuestion = false;
  currentQuestionSet: any = null;

  private destroy$ = new Subject<void>();

  constructor(
    private gameStateService: GameStateService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.gameStateService.categories$
      .pipe(takeUntil(this.destroy$))
      .subscribe(categories => {
        this.categories = categories;
        this.updateAvailableQuestions();
      });

    this.gameStateService.round$
      .pipe(takeUntil(this.destroy$))
      .subscribe(round => {
        this.round = round;
        this.multiplier = this.gameStateService.getRoundMultiplier();
      });

    this.gameStateService.currentQuestion$
      .pipe(takeUntil(this.destroy$))
      .subscribe(current => {
        this.currentQuestionSet = current;
        this.showingQuestion = !!current;
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  isQuestionAnswered(categoryIndex: number, questionIndex: number): boolean {
    return this.categories[categoryIndex]?.questions[questionIndex]?.answered || false;
  }

  getValue(categoryIndex: number, questionIndex: number): number {
    const question = this.categories[categoryIndex]?.questions[questionIndex];
    return question ? question.value : 0;
  }

  selectQuestion(categoryIndex: number, questionIndex: number): void {
    if (!this.isQuestionAnswered(categoryIndex, questionIndex)) {
      this.gameStateService.setCurrentQuestion(categoryIndex, questionIndex);
    }
  }

  updateAvailableQuestions(): void {
    this.availableQuestions = this.gameStateService.getAvailableQuestions();
  }

  proceedToNextRound(): void {
    const currentRound = this.gameStateService.getCurrentRound();

    if (currentRound === GameRound.JEOPARDY) {
      // Move to Double Jeopardy
      this.gameStateService.nextRound();
      this.gameStateService.resetBoardForNextRound();
    } else if (currentRound === GameRound.DOUBLE_JEOPARDY) {
      // Move to Final Jeopardy
      this.gameStateService.nextRound();
      this.router.navigate(['/final']);
    }
  }

  goToFinal(): void {
    this.proceedToNextRound();
  }

  closeQuestion(): void {
    this.gameStateService.clearCurrentQuestion();
    this.showingQuestion = false;
    this.updateAvailableQuestions();
  }

  markAnswered(): void {
    this.gameStateService.markQuestionAnswered();
    this.closeQuestion();
  }
}
