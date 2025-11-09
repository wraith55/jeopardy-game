import { Component, OnInit, OnDestroy, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GameStateService, Player } from '../../services/game-state.service';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';

@Component({
  selector: 'app-player-score',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './player-score.component.html',
  styleUrls: ['./player-score.component.css']
})
export class PlayerScoreComponent implements OnInit, OnDestroy {
  players = signal<Player[]>([]);
  editingPlayerId: number | null = null;
  editingScore = 0;
  editingDelta = 0;
  showDelta = false;
 
  scores = computed(() => {
    const ret = this.players().map((p) => p.score);
    return ret;
  })

  private destroy$ = new Subject<void>();

  constructor(private gameStateService: GameStateService) {}

  ngOnInit(): void {
    this.gameStateService.players$
      .pipe(takeUntil(this.destroy$))
      .subscribe(players => {
        this.players.set(players);
        this
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  startEditing(player: Player): void {
    this.editingPlayerId = player.id;
    this.editingScore = player.score;
    this.editingDelta = 0;
    this.showDelta = false;
  }

  cancelEditing(): void {
    this.editingPlayerId = null;
  }

  saveScore(): void {
    if (this.editingPlayerId !== null) {
      if (this.showDelta) {
        this.gameStateService.updatePlayerScore(this.editingPlayerId, this.editingDelta);
      } else {
        this.gameStateService.setPlayerScore(this.editingPlayerId, this.editingScore);
      }
      this.editingPlayerId = null;
    }
  }

  toggleDeltaMode(): void {
    this.showDelta = !this.showDelta;
    if (this.showDelta) {
      this.editingDelta = 0;
    } else {
      this.editingScore = this.players().find(p => p.id === this.editingPlayerId)?.score || 0;
    }
  }

  toggleScoreBump(playerId: number, amount: number): void {
    this.gameStateService.updatePlayerScore(playerId, amount);
    let player = this.players().find((p) => p.id === playerId);
    if (player) {
      this.startEditing(player);
    }
    
  }
}
