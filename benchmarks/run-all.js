import { execSync } from 'child_process';

const mode = process.argv[2] || 'minimal';

const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
const outputFile = `docs/BENCHMARKS_RESULTS_${timestamp}.md`;

const scenarios = [
    '01-soak.js',
    '02-spike-adtech.js',
    '03-breakpoint.js'
];

const routes = ['user', 'payments', 'stats', 'logs'];

console.log(`Starting benchmark suite in mode: ${mode.toUpperCase()}...`);
console.log(`Results will be saved to: ${outputFile}\n`);

for (const route of routes) {
    if (route === 'logs') {
        console.log('\nResetting logs table for bulk insert...');
        execSync('npm run db:reset', { stdio: 'inherit' });
    }

    for (const scenario of scenarios) {
        console.log(`\n=================================================`);
        console.log(`Executing: Route [/${route}] | Scenario [${scenario}]`);
        console.log(`=================================================\n`);
        
        try {
            execSync(`tsx benchmarks/run-suite.js ${scenario} ${route} ${mode} ${outputFile}`, { stdio: 'inherit' });
        } catch (error) {
            console.error(`Error running ${route} + ${scenario}`);
        }
        
        console.log("\n? Cooldown: waiting 30 seconds between scenarios to prevent OS TCP port starvation...");
        execSync("node -e \"setTimeout(()=>{}, 30000)\"");
    }
}

console.log(`\nAll benchmarks completed! Results saved to ${outputFile}`);

