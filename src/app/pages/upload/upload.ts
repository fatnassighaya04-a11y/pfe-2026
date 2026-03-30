import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-upload',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './upload.html',
  styleUrls: ['./upload.scss']
})
export class Upload {
  dragover = false;
  files: File[] = [];
  extractionParams = {
    documentType: 'auto',
    language: 'fr',
    priority: 'normal',
    autoValidation: true,
    validationThreshold: 85,
    webhookNotification: false
  };

  onDragOver(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.dragover = true;
  }

  onDragLeave(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.dragover = false;
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    event.stopPropagation();
    this.dragover = false;
    const items = event.dataTransfer?.files;
    if (items && items.length > 0) {
      this.addFiles(Array.from(items));
    }
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.addFiles(Array.from(input.files));
    }
  }

  addFiles(newFiles: File[]) {
    this.files.push(...newFiles);
  }

  removeFile(index: number) {
    this.files.splice(index, 1);
  }

  getFileSize(file: File): string {
    const size = file.size;
    if (size < 1024) return size + ' B';
    if (size < 1024 * 1024) return (size / 1024).toFixed(1) + ' KB';
    return (size / (1024 * 1024)).toFixed(1) + ' MB';
  }

  getFileExtension(file: File): string {
    return file.name.split('.').pop()?.toUpperCase() || '';
  }

  cancel() {
    this.files = [];
  }

  launchExtraction() {
    if (this.files.length === 0) {
      alert('Veuillez sélectionner au moins un fichier.');
      return;
    }
    console.log('Extraction lancée', this.extractionParams, this.files);
    alert('Extraction lancée (simulation)');
  }
}