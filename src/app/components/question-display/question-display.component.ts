import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GameStateService } from '../../services/game-state.service';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-question-display',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './question-display.component.html',
  styleUrls: ['./question-display.component.css'],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('300ms', style({ opacity: 1 }))
      ]),
      transition(':leave', [
        animate('300ms', style({ opacity: 0 }))
      ])
    ]),
    trigger('slideIn', [
      transition(':enter', [
        style({ transform: 'scale(0.8)', opacity: 0 }),
        animate('400ms ease-out', style({ transform: 'scale(1)', opacity: 1 }))
      ])
    ])
  ]
})
export class QuestionDisplayComponent implements OnInit {
  @Input() question: any;
  @Input() multiplier: number = 1;
  @Output() close = new EventEmitter<void>();
  @Output() marked = new EventEmitter<void>();

  showQuestion = false;
  showAnswer = false;

  constructor(private gameStateService: GameStateService) {}

  ngOnInit(): void {
    setTimeout(() => {
      this.showQuestion = true;
      this.gameStateService.displayQuestion();
    }, 300);
  }

  displayAnswer(): void {
    this.showAnswer = true;
    this.gameStateService.displayAnswer();
  }

  closeQuestion(): void {
    this.close.emit();
  }

  markQuestionAnswered(): void {
    this.marked.emit();
  }

  getValue(): number {
    return (this.question?.question?.value || 0) * this.multiplier;
  }
}
