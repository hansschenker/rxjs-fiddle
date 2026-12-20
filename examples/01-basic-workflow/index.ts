import { createCollector } from '../../src/collector';
import { createWorkflow } from './workflow';
const collector = createCollector();
createWorkflow(collector.trace).subscribe({
  next: value => console.log(value),
  complete: () => console.log('Completed')
});
console.table(collector.snapshot());
