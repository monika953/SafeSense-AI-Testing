
const fs = require('fs');
const path = require('path');

class CsvReporter {
  constructor() {
    this.rows = [];
  }

  onTestEnd(test, result) {
    this.rows.push({
      id: test.title.match(/TC\d+/)?.[0] || '',
      test: test.title,
      status: result.status.toUpperCase(),
      duration: result.duration,
      error: result.error?.message || ''
    });
  }

  async onEnd() {
    const escape = value =>
      '"' + String(value ?? '').replace(/"/g, '""') + '"';

    const header = [
      'Test ID',
      'Test Name',
      'Status',
      'Duration (ms)',
      'Error'
    ];

    const lines = [
      header.map(escape).join(','),
      ...this.rows.map(row =>
        [
          row.id,
          row.test,
          row.status,
          row.duration,
          row.error
        ].map(escape).join(',')
      )
    ];

    const folder = path.join(process.cwd(), 'test-results');
    fs.mkdirSync(folder, { recursive: true });

    fs.writeFileSync(
      path.join(folder, 'test-results.csv'),
      lines.join('\n'),
      'utf8'
    );

    console.log('CSV report created successfully!');
  }
}

module.exports = CsvReporter;
