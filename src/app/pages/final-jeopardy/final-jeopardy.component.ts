import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { GameStateService, Player } from '../../services/game-state.service';
import { Subject } from 'rxjs';
import { take, takeUntil } from 'rxjs/operators';
import { PlayerScoreComponent } from '../../components/player-score/player-score.component';

interface FinalQuestion {
  category: string;
  question: string;
  answer: string;
}

interface PlayerBet {
  playerId: number;
  bet: number;
  response: string;
  correct: boolean | null;
}

@Component({
  selector: 'app-final-jeopardy',
  standalone: true,
  imports: [CommonModule, FormsModule, PlayerScoreComponent],
  templateUrl: './final-jeopardy.component.html',
  styleUrls: ['./final-jeopardy.component.css']
})
export class FinalJeopardyComponent implements OnInit, OnDestroy {
  players: Player[] = [];
  phase: 'setup' | 'betting' | 'question' | 'response' | 'results' = 'setup';

  finalQuestion: FinalQuestion = {
    category: '',
    question: '',
    answer: ''
  };

  playerBets: Map<number, PlayerBet> = new Map();
  currentPhasePlayer: number = 0;

  private destroy$ = new Subject<void>();

  constructor(
    private gameStateService: GameStateService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.gameStateService.players$
      .pipe(take(1))
      .subscribe(players => {
        this.players = players;
        this.initializePlayerBets();
      });

    // Load Final Jeopardy question from game state if available
    this.gameStateService.finalJeopardyQuestion$
      .pipe(takeUntil(this.destroy$))
      .subscribe(question => {
        if (question) {
          this.finalQuestion = {
            category: question.category,
            question: question.question,
            answer: question.answer
          };
        }
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  initializePlayerBets(): void {
    this.playerBets.clear();
    this.players.forEach(player => {
      this.playerBets.set(player.id, {
        playerId: player.id,
        bet: 0,
        response: '',
        correct: null
      });
    });
  }

  startFinalJeopardy(): void {
    this.phase = 'setup';
  }

  setupQuestion(): void {
    if (this.finalQuestion.category && this.finalQuestion.question && this.finalQuestion.answer) {
      this.phase = 'betting';
      this.currentPhasePlayer = 0;
    }
  }

  nextBetting(): void {
    this.currentPhasePlayer++;
    if (this.currentPhasePlayer >= this.players.length) {
      this.phase = 'question';
    }
  }

  previousBetting(): void {
    if (this.currentPhasePlayer > 0) {
      this.currentPhasePlayer--;
    }
  }

  getCurrentBetPlayer(): Player {
    return this.players[this.currentPhasePlayer] || this.players[0];
  }

  getCurrentBet(): PlayerBet | undefined {
    return this.playerBets.get(this.getCurrentBetPlayer().id);
  }

  maxBet(): number {
    return Math.max(this.getCurrentBetPlayer().score, 1000);
  }

  proceedToQuestion(): void {
    // Validate all bets are set
    let allBetsSet = true;
    for (let player of this.players) {
      const bet = this.playerBets.get(player.id);
      if (bet === undefined || bet.bet === null) {
        allBetsSet = false;
        break;
      }
    }
    if (allBetsSet) {
      this.phase = 'question';
    }
  }

  nextResponse(): void {
    this.currentPhasePlayer++;
    if (this.currentPhasePlayer >= this.players.length) {
      this.phase = 'results';
      this.calculateResults();
    }
  }

  previousResponse(): void {
    if (this.currentPhasePlayer > 0) {
      this.currentPhasePlayer--;
    }
  }

  getCurrentResponsePlayer(): Player {
    return this.players[this.currentPhasePlayer] || this.players[0];
  }

  getCurrentResponse(): PlayerBet | undefined {
    return this.playerBets.get(this.getCurrentResponsePlayer().id);
  }

  markCorrect(): void {
    const bet = this.getCurrentResponse();
    if (bet) {
      bet.correct = true;
      this.gameStateService.updatePlayerScore(bet.playerId, bet.bet);
      bet.bet = 0;
    }
  }

  markIncorrect(): void {
    const bet = this.getCurrentResponse();
    if (bet) {
      bet.correct = false;
      this.gameStateService.updatePlayerScore(bet.playerId, -bet.bet);
      bet.bet = 0;
    }
  }

  calculateResults(): void {
    // Scores already updated during response phase
  }

  getWinner(): Player {
    return this.players.reduce((prev, current) => {
      return current.score > prev.score ? current : prev;
    });
  }

  endGame(): void {
    this.router.navigate(['/setup']);
  }

  proceedToResponses(): void {
    this.phase = 'response';
    this.currentPhasePlayer = 0;
  }
}
