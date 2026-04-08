import type { Reporter, TestCase, TestResult, TestStep, FullResult } from '@playwright/test/reporter';

class TestLogger implements Reporter {
  private timestamp(): string {
    return new Date().toISOString();
  }

  onTestBegin(test: TestCase): void {
    console.log(`[${this.timestamp()}] START: "${test.title}" (${test.parent.title})`);
  }

  onStepBegin(_test: TestCase, _result: TestResult, step: TestStep): void {
    if (step.category === 'test.step') {
      console.log(`  [${this.timestamp()}] STEP: ${step.title}`);
    }
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    const duration = (result.duration / 1000).toFixed(2);
    const status = result.status.toUpperCase();
    const icon = result.status === 'passed' ? 'PASS' : result.status === 'failed' ? 'FAIL' : status;

    console.log(`[${this.timestamp()}] ${icon}: "${test.title}" (${duration}s)`);

    if (result.status === 'failed' && result.error?.message) {
      console.log(`  Error: ${result.error.message.split('\n')[0]}`);
    }
  }

  onEnd(result: FullResult): void {
    console.log(`\n[${this.timestamp()}] SUITE ${result.status.toUpperCase()} (${(result.duration / 1000).toFixed(2)}s)`);
  }
}

export default TestLogger;
