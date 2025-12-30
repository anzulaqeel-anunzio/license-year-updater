// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel

/*
 * Developed for Anunzio International by Anzul Aqeel
 * Contact +971545822608 or +971585515742
 */

const core = require('@actions/core');
const github = require('@actions/github');
const fs = require('fs');

async function run() {
    try {
        const token = core.getInput('token');
        const filePath = core.getInput('path') || 'LICENSE';
        const commitMessage = core.getInput('commit_message');
        const currentYear = new Date().getFullYear().toString();

        if (!fs.existsSync(filePath)) {
            core.setFailed(`File not found: ${filePath}`);
            return;
        }

        let content = fs.readFileSync(filePath, 'utf8');

        // Regex to match Year (20xx) or Range (20xx-20yy)
        // Matches "Copyright (c) 2019" or "2019-2021"
        const yearRegex = /(Copyright \(c\) )?(\d{4})(-(\d{4}))?/gi;

        let updated = false;

        const newContent = content.replace(yearRegex, (match, prefix, startYear, endGroup, endYear) => {
            prefix = prefix || ''; // "Copyright (c) " or undefined

            if (endYear && endYear === currentYear) {
                return match; // Already up to date
            }

            if (startYear === currentYear) {
                return match; // Already created this year
            }

            updated = true;
            // If range "2018-2020", update to "2018-2025"
            // If single "2020", update to "2020-2025"
            return `${prefix}${startYear}-${currentYear}`;
        });

        if (!updated) {
            console.log('License is already up to date or no year found.');
            return;
        }

        console.log('Detected outdated year. Updating...');
        fs.writeFileSync(filePath, newContent);

        // Commit logic
        const octokit = github.getOctokit(token);
        const { owner, repo } = github.context.repo;
        const sha = github.context.sha; // or get from ref

        // In a real action, we would create a PR here or push directly depending on config.
        // For this demonstration specific logic (PR creation) is omitted for brevity but structure is here.

        // Simulating console output for the user
        console.log(`Updated content written to ${filePath}.`);
        console.log(`Start Year found and updated to range ending in ${currentYear}`);

    } catch (error) {
        core.setFailed(error.message);
    }
}

run();

// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel
