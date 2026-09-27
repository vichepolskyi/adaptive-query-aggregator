import fs from 'fs';
import { execSync } from 'child_process';

const scenario = process.argv[2] || '02-spike-adtech.js';
const route = process.argv[3] || 'user'; 
const mode = process.argv[4] || 'minimal'; 

const defaultFileName = `docs/BENCHMARKS_${new Date().toISOString().replace(/[:.]/g, '-')}.md`;
const outputFile = process.argv[5] || defaultFileName;

const endpoints = ['direct', 'dataloader', 'bouncer', 'adaptive'];

fs.appendFileSync(outputFile, `\n## test run: ${scenario} | route: /api/*/${route} | mode: ${mode}\ndate: ${new Date().toISOString()}\n\n`);

for (const target of endpoints) {
    console.log(`\nStarting test: ${target.toUpperCase()} (route: ${route})...`);
    try {
        const k6Flags = mode === 'minimal' ? '--quiet' : '';
        let output = execSync(`k6 run ${k6Flags} -e TARGET=${target} -e ROUTE=${route} benchmarks/scenarios/${scenario}`, { encoding: 'utf-8' });
        
        if (mode === 'minimal') {
            output = output.split('\n').filter(line => !line.match(/^running \(/) && !line.match(/^[a-zA-Z0-9_]+ (.|.)?\s*\[\s*\d+\%?\s*\]/)).join('\n').replace(/\n{3,}/g, '\n\n');
        }

        fs.appendFileSync(outputFile, `### target: ${target}\n\`\`\`text\n${output}\n\`\`\`\n---\n`);
        console.log(`${target} success.`);
    } catch (error) {
        let output = error.stdout ? error.stdout.toString() : 'critical crash / no output';
        if (mode === 'minimal') {
            output = output.split('\n').filter(line => !line.match(/^running \(/) && !line.match(/^[a-zA-Z0-9_]+ (.|.)?\s*\[\s*\d+\%?\s*\]/)).join('\n').replace(/\n{3,}/g, '\n\n');
        }
        
        fs.appendFileSync(outputFile, `### target: ${target}\n**CRASH / LIMIT REACHED**\n\`\`\`text\n${output}\n\`\`\`\n---\n`);
        console.log(`${target} failed.`);
    }
    
    console.log("Cooldown: waiting 15 seconds for OS to release TIME_WAIT TCP sockets...");
    execSync("node -e \"setTimeout(()=>{}, 15000)\"");
}

if (!process.argv[5]) console.log(`Finished. Saved to ${outputFile}`);

