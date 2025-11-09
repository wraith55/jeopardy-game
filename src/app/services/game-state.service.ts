import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Category, Question, FinalJeopardyQuestion } from './csv-parser.service';

export enum GameRound {
  JEOPARDY = 'Jeopardy',
  DOUBLE_JEOPARDY = 'Double Jeopardy',
  FINAL_JEOPARDY = 'Final Jeopardy'
}

export interface Player {
  id: number;
  name: string;
  score: number;
}

export interface CurrentQuestion {
  categoryIndex: number;
  questionIndex: number;
  category: Category;
  question: Question;
}

@Injectable({
  providedIn: 'root'
})
export class GameStateService {

  private playersSubject = new BehaviorSubject<Player[]>([]);
  private jeopardyCategoriesSubject = new BehaviorSubject<Category[]>([]);
  private doubleJeopardyCategoriesSubject = new BehaviorSubject<Category[]>([]);
  private finalJeopardyQuestionSubject = new BehaviorSubject<FinalJeopardyQuestion | null>(null);
  private categoriesSubject = new BehaviorSubject<Category[]>([]);
  private roundSubject = new BehaviorSubject<GameRound>(GameRound.JEOPARDY);
  private currentQuestionSubject = new BehaviorSubject<CurrentQuestion | null>(null);
  private questionDisplayedSubject = new BehaviorSubject<boolean>(false);
  private answerDisplayedSubject = new BehaviorSubject<boolean>(false);

  players$ = this.playersSubject.asObservable();
  categories$ = this.categoriesSubject.asObservable();
  finalJeopardyQuestion$ = this.finalJeopardyQuestionSubject.asObservable();
  round$ = this.roundSubject.asObservable();
  currentQuestion$ = this.currentQuestionSubject.asObservable();
  questionDisplayed$ = this.questionDisplayedSubject.asObservable();
  answerDisplayed$ = this.answerDisplayedSubject.asObservable();

  constructor() {}

  initializePlayers(playerNames: string[]): void {
    const players = playerNames.map((name, index) => ({
      id: index,
      name,
      score: 0
    }));
    this.playersSubject.next(players);
  }

  setCategories(
    jeopardyCategories: Category[],
    doubleJeopardyCategories: Category[],
    finalJeopardyQuestion?: FinalJeopardyQuestion
  ): void {
    this.jeopardyCategoriesSubject.next(jeopardyCategories);
    this.doubleJeopardyCategoriesSubject.next(doubleJeopardyCategories);
    if (finalJeopardyQuestion) {
      this.finalJeopardyQuestionSubject.next(finalJeopardyQuestion);
    }
    // Start with Jeopardy categories
    this.categoriesSubject.next(jeopardyCategories);
  }

  setCurrentQuestion(categoryIndex: number, questionIndex: number): void {
    const categories = this.categoriesSubject.value;
    if (categoryIndex >= 0 && categoryIndex < categories.length) {
      const category = categories[categoryIndex];
      const questions = category.questions;
      if (questionIndex >= 0 && questionIndex < questions.length) {
        const question = questions[questionIndex];
        this.currentQuestionSubject.next({
          categoryIndex,
          questionIndex,
          category,
          question
        });
        this.questionDisplayedSubject.next(false);
        this.answerDisplayedSubject.next(false);
      }
    }
  }

  clearCurrentQuestion(): void {
    this.currentQuestionSubject.next(null);
    this.questionDisplayedSubject.next(false);
    this.answerDisplayedSubject.next(false);
  }

  displayQuestion(): void {
    this.questionDisplayedSubject.next(true);
  }

  displayAnswer(): void {
    this.answerDisplayedSubject.next(true);
  }

  markQuestionAnswered(): void {
    const current = this.currentQuestionSubject.value;
    if (current) {
      const categories = this.categoriesSubject.value;
      categories[current.categoryIndex].questions[current.questionIndex].answered = true;
      this.categoriesSubject.next([...categories]);
    }
  }

  updatePlayerScore(playerId: number, points: number): void {
    const players = this.playersSubject.value;
    const playerIndex = players.findIndex(p => p.id === playerId);
    if (playerIndex !== -1) {
      players[playerIndex].score += points;
      this.playersSubject.next([...players]);
    }
  }

  setPlayerScore(playerId: number, score: number): void {
    const players = this.playersSubject.value;
    const playerIndex = players.findIndex(p => p.id === playerId);
    if (playerIndex !== -1) {
      players[playerIndex].score = score;
      this.playersSubject.next([...players]);
    }
  }

  nextRound(): void {
    const currentRound = this.roundSubject.value;
    if (currentRound === GameRound.JEOPARDY) {
      this.roundSubject.next(GameRound.DOUBLE_JEOPARDY);
      // Load Double Jeopardy categories
      this.categoriesSubject.next(this.doubleJeopardyCategoriesSubject.value);
    } else if (currentRound === GameRound.DOUBLE_JEOPARDY) {
      this.roundSubject.next(GameRound.FINAL_JEOPARDY);
    }
  }

  getCurrentRound(): GameRound {
    return this.roundSubject.value;
  }

  getRoundMultiplier(): number {
    const round = this.roundSubject.value;
    switch (round) {
      case GameRound.JEOPARDY:
        return 1;
      case GameRound.DOUBLE_JEOPARDY:
        return 2;
      case GameRound.FINAL_JEOPARDY:
        return 1; // Final Jeopardy values are custom
      default:
        return 1;
    }
  }

  getAvailableQuestions(): number {
    return this.categoriesSubject.value.reduce((count, cat) => {
      return count + cat.questions.filter(q => !q.answered).length;
    }, 0);
  }

  resetBoardForNextRound(): void {
    // No longer needed - nextRound() loads completely different categories
    // Keep for backwards compatibility if needed
    this.clearCurrentQuestion();
  }

  reset(): void {
    this.playersSubject.next([]);
    this.categoriesSubject.next([]);
    this.roundSubject.next(GameRound.JEOPARDY);
    this.currentQuestionSubject.next(null);
    this.questionDisplayedSubject.next(false);
    this.answerDisplayedSubject.next(false);
  }
}
