import { Injectable } from '@angular/core';

export interface Question {
  question: string;
  answer: string;
  value: number;
  answered: boolean;
}

export interface Category {
  name: string;
  questions: Question[];
}

export interface FinalJeopardyQuestion {
  category: string;
  question: string;
  answer: string;
}

export interface GameData {
  jeopardyCategories: Category[];
  doubleJeopardyCategories: Category[];
  finalJeopardyQuestion: FinalJeopardyQuestion;
}

@Injectable({
  providedIn: 'root'
})
export class CsvParserService {

  parseCsv(csvContent: string): GameData {
    const lines = csvContent.trim().split('\n').filter(line => line.trim());

    if (lines.length < 1) {
      throw new Error('CSV file is empty');
    }

    // Find the "DOUBLE JEOPARDY" separator line
    let doubleJeopardyIndex = -1;
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].toUpperCase().includes('DOUBLE JEOPARDY')) {
        doubleJeopardyIndex = i;
        break;
      }
    }

    if (doubleJeopardyIndex === -1) {
      throw new Error('CSV must contain a "DOUBLE JEOPARDY" section separator');
    }

    // Find the "FINAL JEOPARDY" separator line
    let finalJeopardyIndex = -1;
    for (let i = doubleJeopardyIndex + 1; i < lines.length; i++) {
      if (lines[i].toUpperCase().includes('FINAL JEOPARDY')) {
        finalJeopardyIndex = i;
        break;
      }
    }

    // Parse Jeopardy section (lines 0 to doubleJeopardyIndex-1)
    const jeopardyCategories = this.parseRound(
      lines.slice(0, doubleJeopardyIndex)
    );

    // Parse Double Jeopardy section
    let doubleJeopardyEnd = finalJeopardyIndex !== -1 ? finalJeopardyIndex : lines.length;
    const doubleJeopardyCategories = this.parseRound(
      lines.slice(doubleJeopardyIndex + 1, doubleJeopardyEnd)
    );

    // Parse Final Jeopardy question if it exists
    let finalJeopardyQuestion: FinalJeopardyQuestion;
    if (finalJeopardyIndex !== -1 && finalJeopardyIndex + 1 < lines.length) {
      const finalLine = lines[finalJeopardyIndex + 1].trim();
      finalJeopardyQuestion = this.parseFinalJeopardyLine(finalLine);
    } else {
      // Default if not provided
      finalJeopardyQuestion = {
        category: 'Final Jeopardy',
        question: 'Enter question',
        answer: 'Enter answer'
      };
    }

    return { jeopardyCategories, doubleJeopardyCategories, finalJeopardyQuestion };
  }

  private parseRound(roundLines: string[]): Category[] {
    if (roundLines.length < 1) {
      return [];
    }

    // First line contains category names
    const categoryNames = roundLines[0].split(';').map(name => name.trim());
    const categories: Category[] = categoryNames.map(name => ({
      name,
      questions: []
    }));

    // Each subsequent line contains a question value and then the question/answer pairs
    // Format: $100, "Q: question1|A: answer1", "Q: question2|A: answer2", ...
    for (let i = 1; i < roundLines.length; i++) {
      const line = roundLines[i].trim();
      if (!line) continue;

      const parts = line.split(';').map(p => p.trim());
      const value = this.parseValue(parts[0]);

      if (value === 0) continue;

      // Process each category's question for this value
      for (let j = 1; j < parts.length && j <= categories.length; j++) {
        const qaPair = parts[j];
        if (!qaPair || qaPair === '""' || qaPair === '') {
          continue;
        }

        const { question, answer } = this.parseQuestionAnswer(qaPair);
        if (question && answer) {
          categories[j - 1].questions.push({
            question,
            answer,
            value,
            answered: false
          });
        }
      }
    }

    return categories;
  }

  private parseValue(valueStr: string): number {
    // Handle $100, 100, etc.
    const match = valueStr.match(/\d+/);
    return match ? parseInt(match[0], 10) : 0;
  }

  private parseQuestionAnswer(qaPair: string): { question: string; answer: string } {
    // Remove outer quotes
    let content = qaPair.replace(/^"|"$/g, '');

    // Split by pipe or double colon or | separator
    const parts = content.split('|').map(p => p.trim());

    if (parts.length === 2) {
      let question = parts[0].replace(/^Q:\s*/i, '').trim();
      let answer = parts[1].replace(/^A:\s*/i, '').trim();
      return { question, answer };
    }

    // If no separator found, assume question only
    return { question: content, answer: '' };
  }

  private parseFinalJeopardyLine(line: string): FinalJeopardyQuestion {
    // Format: Category,"Q: question text|A: answer text"
    // Split by comma, but be careful with quoted content
    const parts = this.splitCsvLine(line);

    if (parts.length >= 2) {
      const category = parts[0].trim();
      const qaPair = parts[1].trim();
      const { question, answer } = this.parseQuestionAnswer(qaPair);

      return {
        category: category || 'Final Jeopardy',
        question: question || 'Enter question',
        answer: answer || 'Enter answer'
      };
    }

    return {
      category: 'Final Jeopardy',
      question: 'Enter question',
      answer: 'Enter answer'
    };
  }

  private splitCsvLine(line: string): string[] {
    const result = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      const nextChar = line[i + 1];

      if (char === '"' && (i === 0 || line[i - 1] !== '\\')) {
        inQuotes = !inQuotes;
        current += char;
      } else if (char === ';' && !inQuotes) {
        result.push(current);
        current = '';
      } else {
        current += char;
      }
    }

    if (current) {
      result.push(current);
    }

    return result;
  }
}
