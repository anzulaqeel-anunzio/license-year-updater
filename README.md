# License Year Updater

Automate your New Year's chores! This GitHub Action checks your `LICENSE` file and automatically updates the copyright year to the current one if it's outdated.

## Features

-   **Auto-Update**: Detects old years and replaces them.
-   **Pull Request Creation**: Submits a PR with the update instead of pushing directly (configurable).
-   **Format Agnostic**: Works with most standard license formats.

## Usage

Create a workflow file (e.g., `.github/workflows/update-license.yml`):

```yaml
name: Update License Year
on:
  schedule:
    - cron: '0 0 1 1 *' # Run on January 1st

jobs:
  update-year:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: License Year Updater
        uses: ./
        with:
          token: ${{ secrets.GITHUB_TOKEN }}
          path: 'LICENSE'
```

## Inputs

| Input | Description | Default |
| :--- | :--- | :--- |
| `token` | GITHUB_TOKEN | `${{ github.token }}` |
| `path` | Path to license file | `LICENSE` |
| `commit_message` | Commit message | `Update license copyright year` |

## Contact

Developed for Anunzio International by Anzul Aqeel.
Contact +971545822608 or +971585515742.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.


---
### 🔗 Part of the "Ultimate Utility Toolkit"
This tool is part of the **[Anunzio International Utility Toolkit](https://github.com/anzulaqeel-anunzio/ultimate-utility-toolkit)**.
Check out the full collection of **180+ developer tools, scripts, and templates** in the master repository.

Developed for Anunzio International by Anzul Aqeel.
