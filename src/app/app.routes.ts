import { Routes } from '@angular/router';
import { RegisterComponent } from './pages/register/register.component';
import { LoginComponent } from './pages/login/login.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { ProfileEditComponent } from './pages/profile-edit/profile-edit.component';
import { SearchComponent } from './pages/search/search.component';
import { ProfileDetailComponent } from './pages/profile-detail/profile-detail.component';
import { LandingComponent } from './pages/landing/landing.component';
import { VerifyEmailComponent } from './pages/verify-email/verify-email';
import { ReputationComponent } from './pages/reputation/reputation.component';
import { SecurityTipComponent } from './pages/security-tip/security-tip.component';
import { QuoteTipComponent } from './pages/quote-tip/quote-tip.component';
import { AgreementTipComponent } from './pages/agreement-tip/agreement-tip.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { SupportComponent } from './pages/support/support.component';
import { ForgotPasswordComponent } from './pages/forgot-password/forgot-password';
import { ResetPasswordComponent } from './pages/reset-password/reset-password';

export const routes: Routes = [
  { path: '', redirectTo: '/landing', pathMatch: 'full' },
  
  { path: 'login', component: LoginComponent },
  
  { path: 'register', component: RegisterComponent },

  { path: 'dashboard', component: DashboardComponent},

  { path: 'admin-dashboard', component: AdminDashboardComponent },

  { path: 'profile/edit', component: ProfileEditComponent },

  { path: 'search', component: SearchComponent },

  { path: 'profile/:id', component: ProfileDetailComponent },

  { path: 'landing', component: LandingComponent },
  
  { path: 'verify-email', component: VerifyEmailComponent },

  { path: 'tips/security', component: SecurityTipComponent },

  { path: 'tips/quotes', component: QuoteTipComponent },
  
  { path: 'tips/agreements', component: AgreementTipComponent },
  
  { path: 'reputation', component: ReputationComponent },

  { path: 'support', component: SupportComponent },

  { path: 'forgot-password', component: ForgotPasswordComponent },
  { path: 'reset-password/:token', component: ResetPasswordComponent },
  { path: '**', redirectTo: '/login' }
];