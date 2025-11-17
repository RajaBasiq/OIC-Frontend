import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-message',
  templateUrl: './message.component.html',
  styleUrls: ['./message.component.scss']
})
export class MessageComponent implements OnChanges {
  @Input() message: string = '';
  @Input() priority: 'success' | 'error' | 'warning' = 'success';

  visible: boolean = true;
  fade: boolean = false;
  private timeoutRef: any;

  ngOnChanges(changes: SimpleChanges) {
    if (changes['message'] || changes['priority']) {
      this.showMessage();
    }
  }

  showMessage() {
    this.visible = !!this.message;
    this.fade = false;
    if (this.timeoutRef) {
      clearTimeout(this.timeoutRef);
    }
    if (this.visible && (this.priority === 'success' || this.priority === 'warning')) {
      this.timeoutRef = setTimeout(() => {
        this.fade = true;
        setTimeout(() => {
          this.visible = false;
        }, 500); // duration matches CSS animation
      }, 5000);
    }
  }

  closeMessage() {
    this.fade = true;
    setTimeout(() => {
      this.visible = false;
    }, 500);
    if (this.timeoutRef) {
      clearTimeout(this.timeoutRef);
    }
  }

  get messageClass() {
    return {
      'message-success': this.priority === 'success',
      'message-error': this.priority === 'error',
      'message-warning': this.priority === 'warning',
      'message-base': true,
      'fade-out': this.fade
    };
  }
}