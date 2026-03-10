import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ImageService } from '../../services/image';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-upload-image',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatFormFieldModule,
    MatIconModule
  ],
  templateUrl: './upload-image.html',
  styleUrl: './upload-image.css'
})
export class UploadImageComponent {
  selectedFile: File | null = null;
  previewUrl: string | null = null;
  caption = '';
  isUploading = false;

  constructor(private imageService: ImageService, private router: Router) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
    if (this.selectedFile) {
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.previewUrl = e.target.result;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  async uploadPost() {
    if (!this.selectedFile) return;
    this.isUploading = true;
    try {
      await this.imageService.uploadImage(this.selectedFile, this.caption);
      this.router.navigate(['/']);
    } catch (error) {
      console.error('Upload failed', error);
    } finally {
      this.isUploading = false;
    }
  }

  removeImage() {
    this.selectedFile = null;
    this.previewUrl = null;
  }
}