import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home';
import { LoginComponent } from './components/login/login';
import { RegisterComponent } from './components/register/register';
import { ProfileComponent } from './components/profile/profile';
import { UploadImageComponent } from './components/upload-image/upload-image';
import { ImageDetailComponent } from './components/image-detail/image-detail';
import { ExploreComponent } from './components/explore/explore';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', component: HomeComponent, canActivate: [authGuard] },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'profile/:id', component: ProfileComponent, canActivate: [authGuard] },
  { path: 'upload', component: UploadImageComponent, canActivate: [authGuard] },
  { path: 'post/:id', component: ImageDetailComponent, canActivate: [authGuard] },
  { path: 'explore', component: ExploreComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' }
];