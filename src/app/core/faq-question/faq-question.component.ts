import { Component, Input } from '@angular/core';
import { FAQ } from './question-mock';
import { Question } from './question.model';

@Component({
  standalone:false,
  selector: 'app-faq-question',
  styleUrl: './faq-question.component.scss',
  templateUrl: './faq-question.component.html',
})
export class FaqQuestionComponent {
  @Input() char!: string;

  questions : Question[] | undefined; 

  
  ngOnInit(): void {
    if (this.char) {
      this.questions = FAQ.filter(
        question => question.char.toLowerCase() === this.char.toLowerCase()
      );
    }
  }
}
