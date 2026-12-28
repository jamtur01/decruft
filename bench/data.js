window.BENCHMARK_DATA = {
  "lastUpdate": 1798468717859,
  "repoUrl": "https://github.com/jamtur01/decruft",
  "entries": {
    "decruft benchmarks": [
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "distinct": true,
          "id": "8d01ee963ef5aab0ddefa95f4fe7531b4e3584cb",
          "message": "Add CI benchmark workflow with regression detection",
          "timestamp": "2026-04-10T16:50:06-04:00",
          "tree_id": "18623eae18947c0a466025de2ec36c4e31b90356",
          "url": "https://github.com/jamtur01/decruft/commit/8d01ee963ef5aab0ddefa95f4fe7531b4e3584cb"
        },
        "date": 1775854415776,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2623732,
            "range": "± 19771",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3637783,
            "range": "± 24410",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 396762898,
            "range": "± 10864777",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4028034,
            "range": "± 47635",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2760424,
            "range": "± 146950",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 242631422,
            "range": "± 3685568",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "distinct": true,
          "id": "7dc20fa083733eae8fe3e13f93e5ef9c3c2f8d6c",
          "message": "Fix bench workflow: store data in gh-pages/bench/, no Pages conflict",
          "timestamp": "2026-04-10T16:52:17-04:00",
          "tree_id": "9d535bd6370f034df82fc7391ce598b4b419c449",
          "url": "https://github.com/jamtur01/decruft/commit/7dc20fa083733eae8fe3e13f93e5ef9c3c2f8d6c"
        },
        "date": 1775854537286,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2601601,
            "range": "± 9488",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3659294,
            "range": "± 13814",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 385049305,
            "range": "± 2797464",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 3882867,
            "range": "± 26187",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2778455,
            "range": "± 8750",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 240637450,
            "range": "± 1884481",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "distinct": true,
          "id": "df8aaf278afda0ba09d857329c633a9485c9d4ed",
          "message": "Update actions/checkout to v5 (Node.js 24 support)",
          "timestamp": "2026-04-10T16:56:00-04:00",
          "tree_id": "c7a3807bf26094820c877647f46c70eb8f98f533",
          "url": "https://github.com/jamtur01/decruft/commit/df8aaf278afda0ba09d857329c633a9485c9d4ed"
        },
        "date": 1775854704497,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2584233,
            "range": "± 60661",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3587363,
            "range": "± 22252",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 386959637,
            "range": "± 8622479",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 3946416,
            "range": "± 30394",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2769021,
            "range": "± 17130",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 241070821,
            "range": "± 1748229",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "distinct": true,
          "id": "6448ce28d9e745f0d2b0cce33813980fc5cd3f96",
          "message": "Update all GitHub Actions to latest versions (Node.js 24)\n\n- actions/configure-pages v5 -> v6\n- actions/deploy-pages v4 -> v5\n- actions/upload-artifact v4 -> v7\n- actions/download-artifact v4 -> v8\n- actions/upload-pages-artifact v3 -> v5\n- softprops/action-gh-release v2 -> v2.6.1\n- Swatinem/rust-cache v2 -> v2.9.1\n- benchmark-action/github-action-benchmark v1 -> v1.22.0",
          "timestamp": "2026-04-10T16:58:21-04:00",
          "tree_id": "c3443ec445e4bd31a972f82d9e4fbd30ad5fcd8b",
          "url": "https://github.com/jamtur01/decruft/commit/6448ce28d9e745f0d2b0cce33813980fc5cd3f96"
        },
        "date": 1775854848273,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2586245,
            "range": "± 44024",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3577156,
            "range": "± 18548",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 391290193,
            "range": "± 5666495",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 3919343,
            "range": "± 16454",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2751187,
            "range": "± 18176",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 240283410,
            "range": "± 2462799",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "distinct": true,
          "id": "3fe007e3b619c1d80c43fdbd68e94b6d73546e3b",
          "message": "Fix upload-pages-artifact version tag (v5 -> v5.0.0)",
          "timestamp": "2026-04-10T16:59:41-04:00",
          "tree_id": "34e00a40524f5d20ea3477f4ab58a216fb84c186",
          "url": "https://github.com/jamtur01/decruft/commit/3fe007e3b619c1d80c43fdbd68e94b6d73546e3b"
        },
        "date": 1775854929613,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2613967,
            "range": "± 14371",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3658437,
            "range": "± 58983",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 387807851,
            "range": "± 2053564",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 3907713,
            "range": "± 26935",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2800200,
            "range": "± 27376",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 242215013,
            "range": "± 863866",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "distinct": true,
          "id": "1421757cd3add7cd9b27b931e1e56acdbb508bd6",
          "message": "Add permissions: contents: read to CI workflow (CodeQL alert #2)",
          "timestamp": "2026-04-10T17:01:17-04:00",
          "tree_id": "c8ec0447e2f926255d63cf4d9ea2253e7c9cf728",
          "url": "https://github.com/jamtur01/decruft/commit/1421757cd3add7cd9b27b931e1e56acdbb508bd6"
        },
        "date": 1775855019710,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2585166,
            "range": "± 12625",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3588371,
            "range": "± 106631",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 391398126,
            "range": "± 5253189",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 3921631,
            "range": "± 26000",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2751325,
            "range": "± 12075",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 240210645,
            "range": "± 1456076",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "01c83720ba1e7efaa26c52e905e8aa8cc27b42e5",
          "message": "Merge pull request #1 from jamtur01/fix/restore-readme\n\nRestore README.md",
          "timestamp": "2026-04-10T17:16:38-04:00",
          "tree_id": "2c394b29b39be25fb702b4d31db5209eb4ff9388",
          "url": "https://github.com/jamtur01/decruft/commit/01c83720ba1e7efaa26c52e905e8aa8cc27b42e5"
        },
        "date": 1775855953935,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2569262,
            "range": "± 22926",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3593902,
            "range": "± 40809",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 387882810,
            "range": "± 6347498",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 3947963,
            "range": "± 61547",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2731184,
            "range": "± 35641",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 243740716,
            "range": "± 9415569",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aaa7c7c358abe2294951b1d80a295afbb5323cae",
          "message": "Merge pull request #2 from jamtur01/fix/version-bump\n\nBump to v0.1.1",
          "timestamp": "2026-04-10T17:24:44-04:00",
          "tree_id": "9b1b6428b797df0aa6679f5df2a379df67c72f0f",
          "url": "https://github.com/jamtur01/decruft/commit/aaa7c7c358abe2294951b1d80a295afbb5323cae"
        },
        "date": 1775856425051,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2465132,
            "range": "± 65795",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3418525,
            "range": "± 71387",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 368927047,
            "range": "± 4835788",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 3814339,
            "range": "± 72090",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2634160,
            "range": "± 37766",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 239900177,
            "range": "± 5478280",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6772b8b9ebb0ecee3e4988289bfb5063fbafd0ae",
          "message": "Merge pull request #3 from jamtur01/fix/msrv\n\nAdd MSRV 1.85",
          "timestamp": "2026-04-11T12:00:22-04:00",
          "tree_id": "b60e7a899f83733913b7c2ec35ca7debfd1531fe",
          "url": "https://github.com/jamtur01/decruft/commit/6772b8b9ebb0ecee3e4988289bfb5063fbafd0ae"
        },
        "date": 1775923365551,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2620783,
            "range": "± 21959",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3671913,
            "range": "± 68220",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 387532507,
            "range": "± 4302566",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 3923975,
            "range": "± 41147",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2815840,
            "range": "± 11939",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 243970089,
            "range": "± 2836851",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c57021c194155a9cdbab7f957ea6697a46eff321",
          "message": "Merge pull request #4 from jamtur01/feat/dublin-core\n\nfeat(metadata): add Dublin Core and Parsely metadata support",
          "timestamp": "2026-04-11T12:58:06-04:00",
          "tree_id": "1b8a0b24a6b1692762bddbb4ff8c49bbfe89a98f",
          "url": "https://github.com/jamtur01/decruft/commit/c57021c194155a9cdbab7f957ea6697a46eff321"
        },
        "date": 1775926829341,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2702983,
            "range": "± 21279",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3743987,
            "range": "± 31484",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 388042430,
            "range": "± 946443",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4118214,
            "range": "± 26369",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2875842,
            "range": "± 75021",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 244174725,
            "range": "± 1299088",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9a056a4cbea53138ce503a873d0f18fba0539458",
          "message": "Merge pull request #9 from jamtur01/feat/oracle-fixtures\n\ntest: add oracle fixture tests against defuddle output",
          "timestamp": "2026-04-11T13:28:21-04:00",
          "tree_id": "e1fe45f2e8f01a9a227a55f046c2968af0bb2ee2",
          "url": "https://github.com/jamtur01/decruft/commit/9a056a4cbea53138ce503a873d0f18fba0539458"
        },
        "date": 1775928647901,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2677503,
            "range": "± 26722",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3681506,
            "range": "± 27522",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 392078907,
            "range": "± 5579012",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4197670,
            "range": "± 28858",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2846726,
            "range": "± 90785",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 241951680,
            "range": "± 2124518",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "17791f42412338c1cd05b69dd107be37b530b84c",
          "message": "Merge pull request #15 from jamtur01/fix/content-removal-bugs\n\nFix content removal bugs (#7, #8, #10, #13)",
          "timestamp": "2026-04-11T14:05:01-04:00",
          "tree_id": "57c6abb95ae7e4d9d0acf546e239dd1d5a0c41c9",
          "url": "https://github.com/jamtur01/decruft/commit/17791f42412338c1cd05b69dd107be37b530b84c"
        },
        "date": 1775930845094,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2724976,
            "range": "± 16038",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3798843,
            "range": "± 18800",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 397507022,
            "range": "± 5842868",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4150118,
            "range": "± 80516",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2951042,
            "range": "± 29093",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 250679375,
            "range": "± 2230874",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f042670a308f9462f0e11165bf0ab98de8f891bd",
          "message": "Merge pull request #16 from jamtur01/feat/golden-file-tests\n\nRationalize test suite, fix metadata extraction",
          "timestamp": "2026-04-11T18:04:01-04:00",
          "tree_id": "d8a08e6f2880106df41249825c731d7d316955cb",
          "url": "https://github.com/jamtur01/decruft/commit/f042670a308f9462f0e11165bf0ab98de8f891bd"
        },
        "date": 1775945195629,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2755122,
            "range": "± 12546",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3822703,
            "range": "± 222845",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 399994648,
            "range": "± 2053118",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4159910,
            "range": "± 26725",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2960298,
            "range": "± 55945",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 251846660,
            "range": "± 10872024",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7225b71d434181221fff46f823c0005b721b75e2",
          "message": "Merge pull request #20 from jamtur01/fix/published-dates-and-salon\n\nFix published date extraction, close salon-1",
          "timestamp": "2026-04-11T18:54:36-04:00",
          "tree_id": "22a3468bad3bd70c17ad8e6d46128595ae63a458",
          "url": "https://github.com/jamtur01/decruft/commit/7225b71d434181221fff46f823c0005b721b75e2"
        },
        "date": 1775948230189,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2718041,
            "range": "± 29606",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3770710,
            "range": "± 74805",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 402556938,
            "range": "± 6243758",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4175487,
            "range": "± 19591",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2859336,
            "range": "± 12726",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 247183469,
            "range": "± 1017934",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "distinct": true,
          "id": "f37fb83e94b54c91e6b6532f6fb30074e39451f6",
          "message": "feat: 3-way comparison script (decruft vs defuddle vs readabilityrs)\n\nAdd readabilityrs as third column in compare_sites.sh. Includes a\nminimal CLI wrapper in tools/readabilityrs-cli/ that builds from the\npublished crate.\n\nIssues are gated on decruft vs defuddle only — readabilityrs word\ncounts are shown for reference but don't flag failures (it extracts\n3-7x more words than both decruft and defuddle on most pages).",
          "timestamp": "2026-04-11T19:01:47-04:00",
          "tree_id": "e7f6b7125e4a192bcfe2f6ea2c01006e8f029079",
          "url": "https://github.com/jamtur01/decruft/commit/f37fb83e94b54c91e6b6532f6fb30074e39451f6"
        },
        "date": 1775948670633,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2946257,
            "range": "± 47300",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3865855,
            "range": "± 181368",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 417276278,
            "range": "± 14411448",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4225115,
            "range": "± 48614",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 3182916,
            "range": "± 81421",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 264124298,
            "range": "± 3039625",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7225b71d434181221fff46f823c0005b721b75e2",
          "message": "Merge pull request #20 from jamtur01/fix/published-dates-and-salon\n\nFix published date extraction, close salon-1",
          "timestamp": "2026-04-11T18:54:36-04:00",
          "tree_id": "22a3468bad3bd70c17ad8e6d46128595ae63a458",
          "url": "https://github.com/jamtur01/decruft/commit/7225b71d434181221fff46f823c0005b721b75e2"
        },
        "date": 1775948773830,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2592668,
            "range": "± 95838",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3626295,
            "range": "± 58636",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 382373899,
            "range": "± 4756142",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4003426,
            "range": "± 84916",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2775037,
            "range": "± 12771",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 249082680,
            "range": "± 1388771",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "distinct": true,
          "id": "1ebcedbfc413396df0f6b7321904f41abe6ebc13",
          "message": "build: exclude test fixtures from published crate\n\n6.9MB → 155KB. Test fixtures and golden files are only needed for\ndevelopment, not for downstream consumers.",
          "timestamp": "2026-04-11T19:15:12-04:00",
          "tree_id": "21937a7e6a8e42f267a82ac7918bd48875a79667",
          "url": "https://github.com/jamtur01/decruft/commit/1ebcedbfc413396df0f6b7321904f41abe6ebc13"
        },
        "date": 1775949463467,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2719241,
            "range": "± 9040",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3792596,
            "range": "± 75147",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 399126344,
            "range": "± 1941321",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4140876,
            "range": "± 19272",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2933677,
            "range": "± 6875",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 249810543,
            "range": "± 6129948",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "1285194176d925bd850f15bf306b2b5a39d059e5",
          "message": "Merge pull request #21 from jamtur01/unify-http-fetch\n\nrefactor: unify HTTP fetching into single module",
          "timestamp": "2026-04-11T22:38:19-04:00",
          "tree_id": "9a2fda12698c4caafa7f33377301d7de5e744082",
          "url": "https://github.com/jamtur01/decruft/commit/1285194176d925bd850f15bf306b2b5a39d059e5"
        },
        "date": 1775961647801,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2726287,
            "range": "± 16619",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3742095,
            "range": "± 134787",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 401536993,
            "range": "± 5425387",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4192617,
            "range": "± 23019",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2887373,
            "range": "± 6794",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 248781554,
            "range": "± 847100",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "87a627e38f0c41f3eb4cfc5cccb65bd66aac4fe0",
          "message": "Merge pull request #22 from jamtur01/option-metadata-fields\n\nrefactor: use Option<String> for metadata fields in DecruftResult",
          "timestamp": "2026-04-11T23:00:00-04:00",
          "tree_id": "ce2d956fd30686f57259d0c9de4b63f6d0ec10b0",
          "url": "https://github.com/jamtur01/decruft/commit/87a627e38f0c41f3eb4cfc5cccb65bd66aac4fe0"
        },
        "date": 1775962951273,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2738941,
            "range": "± 43742",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3750598,
            "range": "± 106153",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 404102147,
            "range": "± 5661108",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4221795,
            "range": "± 55200",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2885824,
            "range": "± 69828",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 251094627,
            "range": "± 2175781",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b185e1dd91a62fa99a93f69ee9eb6342b3fa74c6",
          "message": "Merge pull request #23 from jamtur01/pulldown-cmark-github-md\n\nrefactor: replace hand-rolled GitHub markdown parser with pulldown-cmark",
          "timestamp": "2026-04-11T23:10:19-04:00",
          "tree_id": "d447b6d8144f05fc76e3f9d0450fc9f587cea938",
          "url": "https://github.com/jamtur01/decruft/commit/b185e1dd91a62fa99a93f69ee9eb6342b3fa74c6"
        },
        "date": 1775963580595,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2716498,
            "range": "± 11876",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3777354,
            "range": "± 12171",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 396200808,
            "range": "± 2916459",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4119286,
            "range": "± 11253",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2925170,
            "range": "± 19691",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 247664483,
            "range": "± 16495648",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fe03d59e192de883690b57878b74dbfe0e679052",
          "message": "Merge pull request #24 from jamtur01/review-fixes\n\nfix: codebase review fixes — security, GitHub API, docs",
          "timestamp": "2026-04-12T00:26:55-04:00",
          "tree_id": "6e15846285fc01454037f1609661acb0502e21ef",
          "url": "https://github.com/jamtur01/decruft/commit/fe03d59e192de883690b57878b74dbfe0e679052"
        },
        "date": 1775968169989,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2600002,
            "range": "± 31686",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3564590,
            "range": "± 77704",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 387339444,
            "range": "± 3546367",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4044306,
            "range": "± 67502",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2800452,
            "range": "± 40731",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 250420876,
            "range": "± 2806679",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "distinct": true,
          "id": "d03651f18acb0347779a087489bfe2c4be2b0f58",
          "message": "fix: case-insensitive javascript: filter, block data: URIs in markdown\nlinks, escape BBCode output\n\nSecurity:\n- Markdown link sanitizer now uses case-insensitive check via\n  is_dangerous_link() — blocks JavaScript:, JAVASCRIPT:, etc.\n  Previously only matched lowercase javascript:.\n- Block data: and vbscript: URIs in markdown link destinations,\n  not just javascript:.\n- BBCode [img] tag URL now escaped with html_attr_escape() to prevent\n  attribute breakout via embedded quotes.\n- BBCode [url] tag text now escaped with html_escape() to prevent\n  script injection via link text content.\n\nTests:\n- Case variant javascript: links (JavaScript:, JAVASCRIPT:, jAvAsCrIpT:)\n- data: URI in markdown links\n- BBCode img tag attribute escaping\n- BBCode url tag text escaping",
          "timestamp": "2026-04-12T01:13:04-04:00",
          "tree_id": "308c19dd4c64e1fc31212d05f448e10ca4d8a219",
          "url": "https://github.com/jamtur01/decruft/commit/d03651f18acb0347779a087489bfe2c4be2b0f58"
        },
        "date": 1775970937846,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2771057,
            "range": "± 180597",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3821259,
            "range": "± 24583",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 412442094,
            "range": "± 5235069",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4133638,
            "range": "± 28734",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2975544,
            "range": "± 102072",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 257376268,
            "range": "± 3887397",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "02bc0b46f1803d21f2c98504772432bfb647c3a5",
          "message": "Merge pull request #25 from jamtur01/fix-review-round2\n\nfix: SE site names, schema image arrays, relative canonicals, comment",
          "timestamp": "2026-04-12T02:41:44-04:00",
          "tree_id": "a382ce89e769a4da5e33658b5830592019f8c657",
          "url": "https://github.com/jamtur01/decruft/commit/02bc0b46f1803d21f2c98504772432bfb647c3a5"
        },
        "date": 1775976256827,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2737993,
            "range": "± 86591",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3774930,
            "range": "± 129731",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 410243589,
            "range": "± 7437031",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4202801,
            "range": "± 112203",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2907760,
            "range": "± 78911",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 250224024,
            "range": "± 4194046",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "distinct": true,
          "id": "89c473d08089210733b5afdf9b61e7561229a656",
          "message": "fix: refresh Lobsters fixture and golden files\n\nThe Lobsters page is dynamic (scores, timestamps), so the fixture\nand golden files must be from the same fetch. Refetch and regenerate.",
          "timestamp": "2026-04-12T02:56:43-04:00",
          "tree_id": "523be01df637907f96562790a582ea7d1ef0f55c",
          "url": "https://github.com/jamtur01/decruft/commit/89c473d08089210733b5afdf9b61e7561229a656"
        },
        "date": 1775977156747,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2732782,
            "range": "± 80500",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3761531,
            "range": "± 102176",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 398604209,
            "range": "± 6618698",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4166356,
            "range": "± 13626",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2909350,
            "range": "± 11255",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 247990664,
            "range": "± 2572686",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "distinct": true,
          "id": "1605ab792779a1c8da2182252a9530a03be71b23",
          "message": "fix: regenerate Lobsters golden files from merged fixture",
          "timestamp": "2026-04-12T12:19:12-04:00",
          "tree_id": "ce5a3c8160d0b3d5888ac4906df868773cd23cec",
          "url": "https://github.com/jamtur01/decruft/commit/1605ab792779a1c8da2182252a9530a03be71b23"
        },
        "date": 1776010904602,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2703226,
            "range": "± 12482",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3729469,
            "range": "± 44485",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 402640807,
            "range": "± 6743993",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4147684,
            "range": "± 23823",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2883932,
            "range": "± 14141",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 246915463,
            "range": "± 4204510",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "017f20babf94835bf19575381e48a66b34fb367b",
          "message": "Merge pull request #27 from jamtur01/determinism-and-review-fixes\n\nMake parse() pure by default; fix content_selector, clippy, and docs",
          "timestamp": "2026-05-24T21:16:56-04:00",
          "tree_id": "9a08b9414b120febbc1795aa78a6a023e58133a6",
          "url": "https://github.com/jamtur01/decruft/commit/017f20babf94835bf19575381e48a66b34fb367b"
        },
        "date": 1779672033692,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2698505,
            "range": "± 10972",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3714682,
            "range": "± 34329",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 401584763,
            "range": "± 4570707",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4135199,
            "range": "± 24160",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2857518,
            "range": "± 28743",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 246719757,
            "range": "± 1448407",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "distinct": true,
          "id": "5a4c75d9cdbae98135294c3b65dfebcb9b66a41f",
          "message": "release: v0.2.0",
          "timestamp": "2026-05-24T21:22:40-04:00",
          "tree_id": "dab24cdd7b773bc0682b6e0bac18edc3d092d2a3",
          "url": "https://github.com/jamtur01/decruft/commit/5a4c75d9cdbae98135294c3b65dfebcb9b66a41f"
        },
        "date": 1779672313081,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2715584,
            "range": "± 78160",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3970728,
            "range": "± 94599",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 397970801,
            "range": "± 1533375",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4093759,
            "range": "± 22122",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2923512,
            "range": "± 21645",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 249176189,
            "range": "± 851284",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "distinct": true,
          "id": "56d08dbda0f36f3666e97d61ed52852335c3ebbc",
          "message": "docs: bump README install version to 0.2",
          "timestamp": "2026-05-24T21:39:01-04:00",
          "tree_id": "895d1429abe73e97ddda55d3044114d332385043",
          "url": "https://github.com/jamtur01/decruft/commit/56d08dbda0f36f3666e97d61ed52852335c3ebbc"
        },
        "date": 1779673290968,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2712250,
            "range": "± 71210",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 3740246,
            "range": "± 10265",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 394068527,
            "range": "± 3610311",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 4089166,
            "range": "± 23390",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2906902,
            "range": "± 7194",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 247203064,
            "range": "± 2978704",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "james@lovedthanlost.net",
            "name": "James Turnbull",
            "username": "jamtur01"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bab10d5fc9754f1ff810ea4e0f8d3c77f8aee7ec",
          "message": "Merge pull request #28 from jamtur01/fix/clippy-stable-lints\n\nFix Clippy diagnostics on current stable Rust",
          "timestamp": "2026-12-28T09:35:28-05:00",
          "tree_id": "cd0f171f1038c63ebe2cbcad9e3a4f680050c904",
          "url": "https://github.com/jamtur01/decruft/commit/bab10d5fc9754f1ff810ea4e0f8d3c77f8aee7ec"
        },
        "date": 1798468716331,
        "tool": "cargo",
        "benches": [
          {
            "name": "small_page (12KB blog)",
            "value": 2050286,
            "range": "± 13570",
            "unit": "ns/iter"
          },
          {
            "name": "medium_page (317KB stephango)",
            "value": 2866740,
            "range": "± 21448",
            "unit": "ns/iter"
          },
          {
            "name": "large_page (1.1MB wikipedia)",
            "value": 309909825,
            "range": "± 3347856",
            "unit": "ns/iter"
          },
          {
            "name": "github_issue (267KB)",
            "value": 3183691,
            "range": "± 70835",
            "unit": "ns/iter"
          },
          {
            "name": "markdown_output (12KB blog)",
            "value": 2208203,
            "range": "± 35789",
            "unit": "ns/iter"
          },
          {
            "name": "large_page_no_scoring (1.1MB)",
            "value": 195314412,
            "range": "± 3066808",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}