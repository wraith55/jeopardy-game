import { Routes } from '@angular/router';
import { SetupComponent } from './pages/setup/setup.component';
import { GameComponent } from './pages/game/game.component';
import { FinalJeopardyComponent } from './pages/final-jeopardy/final-jeopardy.component';

export const routes: Routes = [
  { path: '', redirectTo: '/setup', pathMatch: 'full' },
  { path: 'setup', component: SetupComponent },
  { path: 'game', component: GameComponent },
  { path: 'final', component: FinalJeopardyComponent },
];
