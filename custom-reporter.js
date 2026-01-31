const fs = require('fs');
const path = require('path');

class MarkdownReporter {
  constructor(options) {
    this.options = options;
    this.results = [];
  }

  onBegin(config, suite) {
    this.startTime = Date.now();
    console.log(`Starting test run with ${suite.allTests().length} tests`);
  }

  onTestEnd(test, result) {
    const testData = {
      title: test.title,
      status: result.status,
      duration: result.duration,
      error: result.error ? result.error.message : null,
      attachments: result.attachments
    };
    this.results.push(testData);
  }

  onEnd(result) {
    const totalDuration = Date.now() - this.startTime;
    const passed = this.results.filter(r => r.status === 'passed').length;
    const failed = this.results.filter(r => r.status === 'failed').length;
    const skipped = this.results.filter(r => r.status === 'skipped').length;

    let markdown = `# Tamil Transliteration Test Report\n\n`;
    markdown += `**Generated:** ${new Date().toLocaleString()}\n\n`;
    markdown += `## Summary\n\n`;
    markdown += `- **Total Tests:** ${this.results.length}\n`;
    markdown += `- **Passed:** ✅ ${passed}\n`;
    markdown += `- **Failed:** ❌ ${failed}\n`;
    markdown += `- **Skipped:** ⏭️ ${skipped}\n`;
    markdown += `- **Duration:** ${totalDuration}ms\n\n`;

    markdown += `## Test Results\n\n`;

    this.results.forEach((test, index) => {
      const statusIcon = test.status === 'passed' ? '✅' : test.status === 'failed' ? '❌' : '⏭️';
      markdown += `### ${index + 1}. ${test.title} ${statusIcon}\n\n`;
      markdown += `- **Status:** ${test.status}\n`;
      markdown += `- **Duration:** ${test.duration}ms\n`;

      if (test.attachments && test.attachments.length > 0) {
        test.attachments.forEach(attachment => {
          if (attachment.contentType === 'text/plain') {
            markdown += `- **${attachment.name}:** ${attachment.body ? attachment.body.toString() : 'N/A'}\n`;
          }
        });
      }

      if (test.error) {
        markdown += `- **Error:** \`${test.error}\`\n`;
      }

      markdown += `\n`;
    });

    const reportPath = path.join(process.cwd(), 'test-report.md');
    fs.writeFileSync(reportPath, markdown);
    console.log(`\n📄 Markdown report generated: ${reportPath}`);
  }
}

module.exports = MarkdownReporter;
