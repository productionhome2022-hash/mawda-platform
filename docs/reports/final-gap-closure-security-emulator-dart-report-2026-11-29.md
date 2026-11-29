# Mawda Platform 2026 — Comprehensive Final Gap Closure, Security, Emulator & Dart Verification Report

- **Assignment ID:** MAWDA-HQ-2026-11-29-FINAL-GAP-CLOSURE
- **Report Timestamp (UTC):** 2026-11-29T13:14:51Z
- **Primary Repository:** productionhome2022-hash/mawda-platform
- **Authorized Development Branch:** codex/mawda-full-platform-implementation
- **Laboratory Repository (Report-Only Delivery):** productionhome2022-hash/mawdda-5000-simulation-lab
- **Baseline Commit SHA:** dbae43d70b795a51c717a33353745c9215b99a8e
- **Overall Assignment Status:** PARTIALLY VERIFIED — OPEN BLOCKERS REMAIN

## 1. Executive Summary of All Executed Steps & Workstreams
1. **Workstream A — Functions Dependency Security Remediation & Root-Cause Analysis:**
   - **Baseline Audit ({
  "auditReportVersion": 2,
  "vulnerabilities": {
    "@firebase/firestore": {
      "name": "@firebase/firestore",
      "severity": "high",
      "isDirect": false,
      "via": [
        "@grpc/grpc-js"
      ],
      "effects": [
        "@firebase/firestore-compat",
        "firebase"
      ],
      "range": "1.3.1-0 - 1.3.1-canary.df1b588 || 1.3.2-0 - 1.3.3-canary.bc4a844 || 1.13.1-0 - 1.13.1-canary.ce3addba || 1.14.0-0 - 1.15.1 || 3.7.3-20221108184443 - 3.7.3-canary.fde5adf63 || >=3.8.0-20221206221533",
      "nodes": [
        "node_modules/@firebase/firestore"
      ],
      "fixAvailable": {
        "name": "firebase",
        "version": "9.14.0",
        "isSemVerMajor": true
      }
    },
    "@firebase/firestore-compat": {
      "name": "@firebase/firestore-compat",
      "severity": "high",
      "isDirect": false,
      "via": [
        "@firebase/firestore"
      ],
      "effects": [
        "firebase"
      ],
      "range": "<=0.0.900-exp.520ca39d0 || 0.2.3-20221108184443 - 0.2.3-canary.fde5adf63 || >=0.3.0-20221206221533",
      "nodes": [
        "node_modules/@firebase/firestore-compat"
      ],
      "fixAvailable": {
        "name": "firebase",
        "version": "9.14.0",
        "isSemVerMajor": true
      }
    },
    "@firebase/rules-unit-testing": {
      "name": "@firebase/rules-unit-testing",
      "severity": "high",
      "isDirect": true,
      "via": [
        "firebase"
      ],
      "effects": [],
      "range": "1.1.0-2020103231751 - 1.1.0-canary.f69db37ca || 1.1.4-2020112174150 || 1.2.4-202121002818 - 1.2.4-202121018311 || 2.0.2-202202622812 - 2.0.2-canary.7f959622d || 2.0.5-20221025194556 - 2.0.5-canary.fde5adf63 || 2.0.6-20230131204242 - 2.0.6-canary.d071bd1ac || 2.0.7-20230203174750 - 2.0.7-canary.fe7da7ec3 || >=3.0.0-20230706020734",
      "nodes": [
        "node_modules/@firebase/rules-unit-testing"
      ],
      "fixAvailable": {
        "name": "@firebase/rules-unit-testing",
        "version": "2.0.7",
        "isSemVerMajor": true
      }
    },
    "@google-cloud/firestore": {
      "name": "@google-cloud/firestore",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        "google-gax"
      ],
      "effects": [
        "firebase-admin"
      ],
      "range": "7.5.0-pre.0 || 7.6.0 - 7.11.6",
      "nodes": [
        "node_modules/@google-cloud/firestore"
      ],
      "fixAvailable": {
        "name": "firebase-admin",
        "version": "14.5.1",
        "isSemVerMajor": true
      }
    },
    "@google-cloud/pubsub": {
      "name": "@google-cloud/pubsub",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        "@opentelemetry/core"
      ],
      "effects": [
        "firebase-tools"
      ],
      "range": "5.1.0 - 6.0.0",
      "nodes": [
        "node_modules/@google-cloud/pubsub"
      ],
      "fixAvailable": {
        "name": "firebase-tools",
        "version": "15.37.0",
        "isSemVerMajor": true
      }
    },
    "@google-cloud/storage": {
      "name": "@google-cloud/storage",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        "retry-request",
        "teeny-request"
      ],
      "effects": [
        "firebase-admin"
      ],
      "range": "2.2.0 - 2.5.0 || 5.19.0 - 8.0.0",
      "nodes": [
        "node_modules/@google-cloud/storage"
      ],
      "fixAvailable": {
        "name": "firebase-admin",
        "version": "14.5.1",
        "isSemVerMajor": true
      }
    },
    "@grpc/grpc-js": {
      "name": "@grpc/grpc-js",
      "severity": "high",
      "isDirect": false,
      "via": [
        {
          "source": 1240623,
          "name": "@grpc/grpc-js",
          "dependency": "@grpc/grpc-js",
          "title": "@grpc/grpc-js: In certain configurations, getAuthContext can return unauthorized certificates as though they were authorized",
          "url": "https://github.com/advisories/GHSA-m9gg-hp2v-232j",
          "severity": "high",
          "cwe": [
            "CWE-295"
          ],
          "cvss": {
            "score": 7.4,
            "vectorString": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:N"
          },
          "range": "<1.13.6"
        },
        {
          "source": 1240625,
          "name": "@grpc/grpc-js",
          "dependency": "@grpc/grpc-js",
          "title": "@grpc/grpc-js: The server transmits some error messages thrown by method handlers to the client in status messages",
          "url": "https://github.com/advisories/GHSA-f596-whhp-79r4",
          "severity": "low",
          "cwe": [
            "CWE-550"
          ],
          "cvss": {
            "score": 3.7,
            "vectorString": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:L/I:N/A:N"
          },
          "range": "<1.13.6"
        }
      ],
      "effects": [
        "@firebase/firestore"
      ],
      "range": "<=1.13.5",
      "nodes": [
        "node_modules/@grpc/grpc-js"
      ],
      "fixAvailable": {
        "name": "firebase",
        "version": "9.14.0",
        "isSemVerMajor": true
      }
    },
    "@opentelemetry/core": {
      "name": "@opentelemetry/core",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        {
          "source": 1153174,
          "name": "@opentelemetry/core",
          "dependency": "@opentelemetry/core",
          "title": "OpenTelemetry Core: Unbounded memory allocation in W3C Baggage propagation",
          "url": "https://github.com/advisories/GHSA-8988-4f7v-96qf",
          "severity": "moderate",
          "cwe": [
            "CWE-770"
          ],
          "cvss": {
            "score": 5.3,
            "vectorString": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:L"
          },
          "range": "<2.8.0"
        }
      ],
      "effects": [
        "@google-cloud/pubsub"
      ],
      "range": "<2.8.0",
      "nodes": [
        "node_modules/@opentelemetry/core"
      ],
      "fixAvailable": {
        "name": "firebase-tools",
        "version": "15.37.0",
        "isSemVerMajor": true
      }
    },
    "archiver": {
      "name": "archiver",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        "archiver-utils",
        "zip-stream"
      ],
      "effects": [],
      "range": "7.0.0 - 7.0.1",
      "nodes": [
        "node_modules/archiver"
      ],
      "fixAvailable": true
    },
    "archiver-utils": {
      "name": "archiver-utils",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        "glob"
      ],
      "effects": [
        "archiver",
        "zip-stream"
      ],
      "range": ">=5.0.1",
      "nodes": [
        "node_modules/archiver-utils"
      ],
      "fixAvailable": true
    },
    "basic-ftp": {
      "name": "basic-ftp",
      "severity": "high",
      "isDirect": false,
      "via": [
        {
          "source": 1240853,
          "name": "basic-ftp",
          "dependency": "basic-ftp",
          "title": "basic-ftp: Quadratic-time CPU denial of service in Client.list() Unix directory-listing parser (RE_LINE backtracking)",
          "url": "https://github.com/advisories/GHSA-c475-qrg2-pj4r",
          "severity": "high",
          "cwe": [
            "CWE-1333"
          ],
          "cvss": {
            "score": 0,
            "vectorString": null
          },
          "range": "<=6.2.0"
        },
        {
          "source": 1246355,
          "name": "basic-ftp",
          "dependency": "basic-ftp",
          "title": "basic-ftp: Uncaught TypeError in MLSD directory-listing parser via __proto__ fact name causes DoS in Client.list()",
          "url": "https://github.com/advisories/GHSA-5pm8-86m8-9m6r",
          "severity": "moderate",
          "cwe": [
            "CWE-248",
            "CWE-1321"
          ],
          "cvss": {
            "score": 5.3,
            "vectorString": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:L"
          },
          "range": "<=6.2.3"
        },
        {
          "source": 1246367,
          "name": "basic-ftp",
          "dependency": "basic-ftp",
          "title": "basic-ftp: Uncaught exception crashes the Node.js process when a password (or resumed-download path) contains CR/LF",
          "url": "https://github.com/advisories/GHSA-r4jh-29pc-gfqr",
          "severity": "moderate",
          "cwe": [
            "CWE-248",
            "CWE-755"
          ],
          "cvss": {
            "score": 5.9,
            "vectorString": "CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:N/A:H"
          },
          "range": "<=6.2.2"
        }
      ],
      "effects": [
        "get-uri"
      ],
      "range": "<=6.2.3",
      "nodes": [
        "node_modules/basic-ftp"
      ],
      "fixAvailable": {
        "name": "firebase-tools",
        "version": "15.37.0",
        "isSemVerMajor": true
      }
    },
    "csv-parse": {
      "name": "csv-parse",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        {
          "source": 1193670,
          "name": "csv-parse",
          "dependency": "csv-parse",
          "title": "node-csv: Prototype replacement still reachable via columns path",
          "url": "https://github.com/advisories/GHSA-8cw4-87c7-c6xx",
          "severity": "moderate",
          "cwe": [
            "CWE-1321"
          ],
          "cvss": {
            "score": 0,
            "vectorString": null
          },
          "range": "<7.0.2"
        }
      ],
      "effects": [
        "firebase-tools"
      ],
      "range": "<7.0.2",
      "nodes": [
        "node_modules/csv-parse"
      ],
      "fixAvailable": {
        "name": "firebase-tools",
        "version": "15.37.0",
        "isSemVerMajor": true
      }
    },
    "exegesis": {
      "name": "exegesis",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        "glob"
      ],
      "effects": [],
      "range": ">=4.1.2",
      "nodes": [
        "node_modules/exegesis"
      ],
      "fixAvailable": true
    },
    "firebase": {
      "name": "firebase",
      "severity": "high",
      "isDirect": true,
      "via": [
        "@firebase/firestore",
        "@firebase/firestore-compat"
      ],
      "effects": [
        "@firebase/rules-unit-testing"
      ],
      "range": "0.900.22 || 6.0.2-0 - 6.0.2-canary.42eae23 || 6.0.3-0 - 6.0.4-canary.bc4a844 || 7.9.1-0 - 7.9.1-canary.0396117e || 7.13.2-0 - 7.13.2-canary.ce3addba || 7.14.0-0 - 7.15.1 || 8.10.0-20217172214 - 8.10.0-canary.f40c0db53 || 9.0.0-20217250818 - 9.0.0-canary.d0d3acb10 || 9.0.1-2021727231341 - 9.0.1-canary.e039e1472 || 9.0.2-2021891633 - 9.0.2-canary.ff9baf70c || 9.0.3-202181503543 - 9.1.0-canary.f7d8324a1 || 9.1.1-2021830195733 - 9.1.1-canary.e70de6201 || 9.1.2-20219523556 - 9.1.2-canary.fc1d36497 || 9.13.1-20221108184443 - 9.14.0-canary.fde5adf63 || >=9.15.0-20221206221533",
      "nodes": [
        "node_modules/firebase"
      ],
      "fixAvailable": {
        "name": "firebase",
        "version": "9.14.0",
        "isSemVerMajor": true
      }
    },
    "firebase-admin": {
      "name": "firebase-admin",
      "severity": "moderate",
      "isDirect": true,
      "via": [
        "@google-cloud/firestore",
        "@google-cloud/storage"
      ],
      "effects": [
        "firebase-functions"
      ],
      "range": "7.0.0 - 8.2.0 || 11.0.0 - 14.3.0",
      "nodes": [
        "node_modules/firebase-admin"
      ],
      "fixAvailable": {
        "name": "firebase-admin",
        "version": "14.5.1",
        "isSemVerMajor": true
      }
    },
    "firebase-functions": {
      "name": "firebase-functions",
      "severity": "moderate",
      "isDirect": true,
      "via": [
        "firebase-admin"
      ],
      "effects": [],
      "range": "2.2.0 - 2.3.1 || 5.0.0 - 7.2.6-rc.0",
      "nodes": [
        "node_modules/firebase-functions"
      ],
      "fixAvailable": {
        "name": "firebase-functions",
        "version": "7.4.0",
        "isSemVerMajor": true
      }
    },
    "firebase-tools": {
      "name": "firebase-tools",
      "severity": "high",
      "isDirect": true,
      "via": [
        "@google-cloud/pubsub",
        "archiver",
        "csv-parse",
        "exegesis",
        "gaxios",
        "glob",
        "proxy-agent",
        "stream-json",
        "tar",
        "uuid",
        "zod"
      ],
      "effects": [],
      "range": "*",
      "nodes": [
        "node_modules/firebase-tools"
      ],
      "fixAvailable": {
        "name": "firebase-tools",
        "version": "15.37.0",
        "isSemVerMajor": true
      }
    },
    "gaxios": {
      "name": "gaxios",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        "rimraf",
        "uuid"
      ],
      "effects": [
        "firebase-tools",
        "googleapis-common"
      ],
      "range": "6.4.0 - 6.7.1 || 7.1.3",
      "nodes": [
        "node_modules/gaxios",
        "node_modules/googleapis-common/node_modules/gaxios"
      ],
      "fixAvailable": {
        "name": "firebase-tools",
        "version": "15.37.0",
        "isSemVerMajor": true
      }
    },
    "get-uri": {
      "name": "get-uri",
      "severity": "high",
      "isDirect": false,
      "via": [
        "basic-ftp"
      ],
      "effects": [
        "pac-proxy-agent"
      ],
      "range": "5.0.0 - 8.0.1",
      "nodes": [
        "node_modules/get-uri"
      ],
      "fixAvailable": {
        "name": "firebase-tools",
        "version": "15.37.0",
        "isSemVerMajor": true
      }
    },
    "glob": {
      "name": "glob",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        {
          "source": 1244013,
          "name": "glob",
          "dependency": "glob",
          "title": "Glob: AbortSignal cancellation bypass allows post-timeout filesystem traversal",
          "url": "https://github.com/advisories/GHSA-3g3m-2fjr-6pw4",
          "severity": "moderate",
          "cwe": [
            "CWE-400"
          ],
          "cvss": {
            "score": 0,
            "vectorString": null
          },
          "range": ">=9.0.0 <=14.0.1"
        },
        "minimatch"
      ],
      "effects": [
        "archiver-utils",
        "exegesis",
        "firebase-tools",
        "rimraf"
      ],
      "range": "9.0.0 - 14.0.1",
      "nodes": [
        "node_modules/glob"
      ],
      "fixAvailable": {
        "name": "firebase-tools",
        "version": "15.37.0",
        "isSemVerMajor": true
      }
    },
    "google-gax": {
      "name": "google-gax",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        "retry-request",
        "rimraf",
        "uuid"
      ],
      "effects": [
        "@google-cloud/firestore"
      ],
      "range": "4.0.5-experimental - 4.6.1 || 5.0.5 - 5.0.8",
      "nodes": [
        "node_modules/@google-cloud/pubsub/node_modules/google-gax",
        "node_modules/google-gax"
      ],
      "fixAvailable": {
        "name": "firebase-admin",
        "version": "14.5.1",
        "isSemVerMajor": true
      }
    },
    "googleapis-common": {
      "name": "googleapis-common",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        "gaxios"
      ],
      "effects": [],
      "range": "8.0.2-rc.0 - 9.0.1",
      "nodes": [
        "node_modules/googleapis-common"
      ],
      "fixAvailable": true
    },
    "minimatch": {
      "name": "minimatch",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        {
          "source": 1244623,
          "name": "minimatch",
          "dependency": "minimatch",
          "title": "minimatch has potential denial of service via globparts amplification",
          "url": "https://github.com/advisories/GHSA-g3hv-75wg-m249",
          "severity": "moderate",
          "cwe": [
            "CWE-405"
          ],
          "cvss": {
            "score": 0,
            "vectorString": null
          },
          "range": ">=7.0.0 <11.0.1"
        }
      ],
      "effects": [
        "glob"
      ],
      "range": "7.0.0 - 11.0.0",
      "nodes": [
        "node_modules/glob/node_modules/minimatch"
      ],
      "fixAvailable": {
        "name": "firebase-tools",
        "version": "15.37.0",
        "isSemVerMajor": true
      }
    },
    "pac-proxy-agent": {
      "name": "pac-proxy-agent",
      "severity": "high",
      "isDirect": false,
      "via": [
        "get-uri"
      ],
      "effects": [
        "proxy-agent"
      ],
      "range": "6.0.0 - 9.1.0",
      "nodes": [
        "node_modules/pac-proxy-agent"
      ],
      "fixAvailable": {
        "name": "firebase-tools",
        "version": "15.37.0",
        "isSemVerMajor": true
      }
    },
    "proxy-agent": {
      "name": "proxy-agent",
      "severity": "high",
      "isDirect": false,
      "via": [
        "pac-proxy-agent"
      ],
      "effects": [
        "firebase-tools"
      ],
      "range": "6.0.0 - 8.0.2",
      "nodes": [
        "node_modules/proxy-agent"
      ],
      "fixAvailable": {
        "name": "firebase-tools",
        "version": "15.37.0",
        "isSemVerMajor": true
      }
    },
    "re2": {
      "name": "re2",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        {
          "source": 1130576,
          "name": "re2",
          "dependency": "re2",
          "title": "re2: Out-of-bounds heap read in `exec`/`test`/`match` via attacker-influenced `lastIndex` on a non-ASCII subject → uncatchable process crash (DoS)",
          "url": "https://github.com/advisories/GHSA-ff84-5f28-78qj",
          "severity": "moderate",
          "cwe": [
            "CWE-125"
          ],
          "cvss": {
            "score": 5.7,
            "vectorString": "CVSS:3.1/AV:L/AC:H/PR:N/UI:N/S:U/C:L/I:N/A:H"
          },
          "range": "<=1.25.1"
        },
        {
          "source": 1130577,
          "name": "re2",
          "dependency": "re2",
          "title": "re2: Global `String.prototype.match` with an empty-matchable pattern never advances → infinite loop with unbounded native memory growth (DoS)",
          "url": "https://github.com/advisories/GHSA-6hxr-mr5r-9836",
          "severity": "moderate",
          "cwe": [
            "CWE-835"
          ],
          "cvss": {
            "score": 6.2,
            "vectorString": "CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H"
          },
          "range": "<=1.25.1"
        },
        {
          "source": 1138117,
          "name": "re2",
          "dependency": "re2",
          "title": "node-re2: Out-of-bounds heap read in `replace`/`split` via a `Buffer` ending in a truncated multi-byte UTF-8 character → adjacent heap memory disclosed to JavaScript",
          "url": "https://github.com/advisories/GHSA-j4r3-hg7j-8chg",
          "severity": "moderate",
          "cwe": [
            "CWE-125"
          ],
          "cvss": {
            "score": 5.1,
            "vectorString": "CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:L/I:N/A:L"
          },
          "range": "<=1.26.0"
        },
        {
          "source": 1138118,
          "name": "re2",
          "dependency": "re2",
          "title": "node-re2: String.prototype.replace(re2, template) aborts the Node process (uncatchable ToLocalChecked on empty MaybeLocal) when the result exceeds V8's max string length",
          "url": "https://github.com/advisories/GHSA-8hcv-x26h-mcgp",
          "severity": "moderate",
          "cwe": [
            "CWE-617"
          ],
          "cvss": {
            "score": 6.2,
            "vectorString": "CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H"
          },
          "range": "<=1.25.0"
        }
      ],
      "effects": [],
      "range": "<=1.26.0",
      "nodes": [
        "node_modules/re2"
      ],
      "fixAvailable": true
    },
    "retry-request": {
      "name": "retry-request",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        "teeny-request"
      ],
      "effects": [
        "@google-cloud/storage",
        "google-gax"
      ],
      "range": "7.0.0 - 7.0.2",
      "nodes": [
        "node_modules/retry-request"
      ],
      "fixAvailable": {
        "name": "firebase-admin",
        "version": "14.5.1",
        "isSemVerMajor": true
      }
    },
    "rimraf": {
      "name": "rimraf",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        "glob"
      ],
      "effects": [
        "gaxios",
        "google-gax"
      ],
      "range": "4.2.0 - 6.1.3",
      "nodes": [
        "node_modules/rimraf"
      ],
      "fixAvailable": {
        "name": "firebase-tools",
        "version": "15.37.0",
        "isSemVerMajor": true
      }
    },
    "stream-json": {
      "name": "stream-json",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        {
          "source": 1164823,
          "name": "stream-json",
          "dependency": "stream-json",
          "title": "stream-json: pick/ignore/filter/replace filters are O(depth²) on nested input — small crafted JSON blocks the event loop for seconds→minutes (DoS)",
          "url": "https://github.com/advisories/GHSA-528h-pc64-c93x",
          "severity": "moderate",
          "cwe": [
            "CWE-407"
          ],
          "cvss": {
            "score": 6.2,
            "vectorString": "CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H"
          },
          "range": "<=3.4.0"
        },
        {
          "source": 1241262,
          "name": "stream-json",
          "dependency": "stream-json",
          "title": "stream-json: JSONC parser and verifier re-scan the whole accumulated comment on every input chunk",
          "url": "https://github.com/advisories/GHSA-hqr4-qq8f-hg3x",
          "severity": "moderate",
          "cwe": [
            "CWE-407"
          ],
          "cvss": {
            "score": 6.2,
            "vectorString": "CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H"
          },
          "range": "<=3.5.0"
        },
        {
          "source": 1241263,
          "name": "stream-json",
          "dependency": "stream-json",
          "title": "stream-json has a prototype pollution issue: Assembler writes this.current[this.key] on plain objects",
          "url": "https://github.com/advisories/GHSA-mjw6-4jj6-33hc",
          "severity": "moderate",
          "cwe": [
            "CWE-1321"
          ],
          "cvss": {
            "score": 5.1,
            "vectorString": "CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:N/I:L/A:L"
          },
          "range": "<3.6.0"
        }
      ],
      "effects": [],
      "range": "<=3.5.0",
      "nodes": [
        "node_modules/stream-json"
      ],
      "fixAvailable": true
    },
    "tar": {
      "name": "tar",
      "severity": "critical",
      "isDirect": false,
      "via": [
        {
          "source": 1112659,
          "name": "tar",
          "dependency": "tar",
          "title": "node-tar Vulnerable to Arbitrary File Creation/Overwrite via Hardlink Path Traversal",
          "url": "https://github.com/advisories/GHSA-34x7-hfp2-rc4v",
          "severity": "high",
          "cwe": [
            "CWE-22",
            "CWE-59"
          ],
          "cvss": {
            "score": 8.2,
            "vectorString": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:L/A:N"
          },
          "range": "<7.5.7"
        },
        {
          "source": 1113300,
          "name": "tar",
          "dependency": "tar",
          "title": "node-tar is Vulnerable to Arbitrary File Overwrite and Symlink Poisoning via Insufficient Path Sanitization",
          "url": "https://github.com/advisories/GHSA-8qq5-rm4j-mr97",
          "severity": "high",
          "cwe": [
            "CWE-22"
          ],
          "cvss": {
            "score": 0,
            "vectorString": null
          },
          "range": "<=7.5.2"
        },
        {
          "source": 1113375,
          "name": "tar",
          "dependency": "tar",
          "title": "Arbitrary File Read/Write via Hardlink Target Escape Through Symlink Chain in node-tar Extraction",
          "url": "https://github.com/advisories/GHSA-83g3-92jg-28cx",
          "severity": "high",
          "cwe": [
            "CWE-22"
          ],
          "cvss": {
            "score": 7.1,
            "vectorString": "CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:N"
          },
          "range": "<7.5.8"
        },
        {
          "source": 1114200,
          "name": "tar",
          "dependency": "tar",
          "title": "tar has Hardlink Path Traversal via Drive-Relative Linkpath",
          "url": "https://github.com/advisories/GHSA-qffp-2rhf-9h96",
          "severity": "high",
          "cwe": [
            "CWE-22",
            "CWE-59"
          ],
          "cvss": {
            "score": 0,
            "vectorString": null
          },
          "range": "<=7.5.9"
        },
        {
          "source": 1114302,
          "name": "tar",
          "dependency": "tar",
          "title": "node-tar Symlink Path Traversal via Drive-Relative Linkpath",
          "url": "https://github.com/advisories/GHSA-9ppj-qmqm-q256",
          "severity": "high",
          "cwe": [
            "CWE-22"
          ],
          "cvss": {
            "score": 0,
            "vectorString": null
          },
          "range": "<=7.5.10"
        },
        {
          "source": 1114680,
          "name": "tar",
          "dependency": "tar",
          "title": "Race Condition in node-tar Path Reservations via Unicode Ligature Collisions on macOS APFS",
          "url": "https://github.com/advisories/GHSA-r6q2-hw4h-h46w",
          "severity": "high",
          "cwe": [
            "CWE-176",
            "CWE-367"
          ],
          "cvss": {
            "score": 8.8,
            "vectorString": "CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:L/I:H/A:L"
          },
          "range": "<=7.5.3"
        },
        {
          "source": 1120782,
          "name": "tar",
          "dependency": "tar",
          "title": "node-tar applies PAX size override to intermediary GNU long-name/long-link headers, causing tar parser interpretation differential (file smuggling)",
          "url": "https://github.com/advisories/GHSA-vmf3-w455-68vh",
          "severity": "moderate",
          "cwe": [
            "CWE-436"
          ],
          "cvss": {
            "score": 0,
            "vectorString": null
          },
          "range": "<=7.5.15"
        },
        {
          "source": 1123939,
          "name": "tar",
          "dependency": "tar",
          "title": "node-tar: Process crash via PAX numeric path type confusion",
          "url": "https://github.com/advisories/GHSA-w8wr-v893-vjvp",
          "severity": "moderate",
          "cwe": [
            "CWE-704"
          ],
          "cvss": {
            "score": 5.3,
            "vectorString": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:L"
          },
          "range": "<=7.5.17"
        },
        {
          "source": 1123940,
          "name": "tar",
          "dependency": "tar",
          "title": "node-tar: Decompression/parse DoS via unlimited input",
          "url": "https://github.com/advisories/GHSA-23hp-3jrh-7fpw",
          "severity": "critical",
          "cwe": [
            "CWE-770"
          ],
          "cvss": {
            "score": 7.5,
            "vectorString": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H"
          },
          "range": "<=7.5.18"
        },
        {
          "source": 1123941,
          "name": "tar",
          "dependency": "tar",
          "title": "node-tar: Negative tar entry size causes infinite loop in archive replace",
          "url": "https://github.com/advisories/GHSA-8x88-c5mf-7j5w",
          "severity": "high",
          "cwe": [
            "CWE-835"
          ],
          "cvss": {
            "score": 7.5,
            "vectorString": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H"
          },
          "range": "<=7.5.17"
        },
        {
          "source": 1123942,
          "name": "tar",
          "dependency": "tar",
          "title": "node-tar: Uncaught Exception DoS via NUL byte in PAX path/linkpath records",
          "url": "https://github.com/advisories/GHSA-gvwx-54wh-qm9j",
          "severity": "moderate",
          "cwe": [
            "CWE-248"
          ],
          "cvss": {
            "score": 5.3,
            "vectorString": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:L"
          },
          "range": "<=7.5.16"
        },
        {
          "source": 1145647,
          "name": "tar",
          "dependency": "tar",
          "title": "node-tar: Uncontrolled recursion in mapHas/filesFilter allows uncatchable stack-overflow DoS via crafted long-path tar with member selection",
          "url": "https://github.com/advisories/GHSA-r292-9mhp-454m",
          "severity": "high",
          "cwe": [
            "CWE-400",
            "CWE-674"
          ],
          "cvss": {
            "score": 7.5,
            "vectorString": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H"
          },
          "range": "<=7.5.20"
        }
      ],
      "effects": [
        "firebase-tools"
      ],
      "range": "<=7.5.20",
      "nodes": [
        "node_modules/tar"
      ],
      "fixAvailable": {
        "name": "firebase-tools",
        "version": "15.37.0",
        "isSemVerMajor": true
      }
    },
    "teeny-request": {
      "name": "teeny-request",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        "uuid"
      ],
      "effects": [
        "@google-cloud/storage",
        "retry-request"
      ],
      "range": "3.9.1 - 9.0.0",
      "nodes": [
        "node_modules/teeny-request"
      ],
      "fixAvailable": {
        "name": "firebase-admin",
        "version": "14.5.1",
        "isSemVerMajor": true
      }
    },
    "universal-analytics": {
      "name": "universal-analytics",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        "uuid"
      ],
      "effects": [],
      "range": "0.4.7 - 0.5.3",
      "nodes": [
        "node_modules/universal-analytics"
      ],
      "fixAvailable": true
    },
    "uuid": {
      "name": "uuid",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        {
          "source": 1119441,
          "name": "uuid",
          "dependency": "uuid",
          "title": "uuid: Missing buffer bounds check in v3/v5/v6 when buf is provided",
          "url": "https://github.com/advisories/GHSA-w5hq-g745-h8pq",
          "severity": "moderate",
          "cwe": [
            "CWE-787",
            "CWE-1285"
          ],
          "cvss": {
            "score": 7.5,
            "vectorString": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:N"
          },
          "range": "<11.1.1"
        }
      ],
      "effects": [
        "firebase-tools",
        "gaxios",
        "google-gax",
        "teeny-request",
        "universal-analytics"
      ],
      "range": "<11.1.1",
      "nodes": [
        "node_modules/gaxios/node_modules/uuid",
        "node_modules/google-gax/node_modules/uuid",
        "node_modules/teeny-request/node_modules/uuid",
        "node_modules/uuid"
      ],
      "fixAvailable": {
        "name": "firebase-tools",
        "version": "15.37.0",
        "isSemVerMajor": true
      }
    },
    "zip-stream": {
      "name": "zip-stream",
      "severity": "moderate",
      "isDirect": false,
      "via": [
        "archiver-utils"
      ],
      "effects": [],
      "range": "6.0.0 - 6.0.1",
      "nodes": [
        "node_modules/zip-stream"
      ],
      "fixAvailable": true
    },
    "zod": {
      "name": "zod",
      "severity": "high",
      "isDirect": false,
      "via": [
        {
          "source": 1243066,
          "name": "zod",
          "dependency": "zod",
          "title": "Zod can exhaust memory while validating oversized constrained collections",
          "url": "https://github.com/advisories/GHSA-mrhx-c7xc-m3w5",
          "severity": "high",
          "cwe": [
            "CWE-770"
          ],
          "cvss": {
            "score": 7.5,
            "vectorString": "CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H"
          },
          "range": "<4.6.6"
        }
      ],
      "effects": [
        "firebase-tools"
      ],
      "range": "<4.6.6",
      "nodes": [
        "node_modules/zod"
      ],
      "fixAvailable": {
        "name": "firebase-tools",
        "version": "15.37.0",
        "isSemVerMajor": true
      }
    }
  },
  "metadata": {
    "vulnerabilities": {
      "info": 0,
      "low": 0,
      "moderate": 23,
      "high": 11,
      "critical": 1,
      "total": 35
    },
    "dependencies": {
      "prod": 213,
      "dev": 598,
      "optional": 69,
      "peer": 0,
      "peerOptional": 0,
      "total": 854
    }
  }
}):**  (),  (, Usage:  [options] [command]

Options:
  -V, --version                        output the version number
  -P, --project <alias_or_project_id>  the Firebase project to use for this
                                       command
  --account <email>                    the Google account to use for
                                       authorization
  -j, --json                           output JSON instead of text, also
                                       triggers non-interactive mode
  --token <token>                      DEPRECATED - will be removed in a future
                                       major version - supply an auth token for
                                       this command
  --non-interactive                    error out of the command instead of
                                       waiting for prompts
  -i, --interactive                    force prompts to be displayed
  --debug                              print verbose debug output and keep a
                                       debug log file
  -c, --config <path>                  path to the firebase.json file to use
                                       for configuration
  -h, --help                           display help for command

Commands:
  deploy [options]                     deploy code and assets to your
                                       Firebase project
  ext                                  display information on how to use ext
                                       commands and extensions installed to
                                       your project
  help [command]                       display help information
  init [feature]                       interactively configure the current
                                       directory as a Firebase project
                                       directory
  login [options] [auth_code]          log the CLI into Firebase
  logout [email]                       log the CLI out of Firebase
  mcp|experimental:mcp                 Run the multi-modal conversational
                                       platform (MCP) server.
  open [link]                          quickly open a browser to relevant
                                       project resources
  serve [options]                      start a local server for your static
                                       assets
  target [type]                        display configured deploy targets for
                                       the current project
  use [options] [alias_or_project_id]  set an active Firebase project for
                                       your working directory
  appcheck                             manage appcheck resources
  appdistribution                      manage App Distribution resources
  apptesting                           manage apptesting resources
  apps                                 manage Firebase apps
  auth                                 manage Firebase Auth
  crashlytics                          manage Crashlytics symbols and
                                       mappings
  database                             manage Realtime Database
  emulators                            start and manage local Firebase
                                       emulators
  experiments                          enable and disable CLI experiments
  firestore                            manage Cloud Firestore resources
  functions                            manage Cloud Functions
  hosting                              manage Firebase Hosting sites and
                                       channels
  apphosting                           manage App Hosting resources
  projects                             manage Firebase projects
  remoteconfig                         manage Remote Config
  setup                                manage setup resources
  dataconnect                          manage Data Connect resources
  studio                               manage studio resources

To see more about a specific namespace or command, run:
  firebase <namespace|command> --help, , , , , , , , , ), , .
   - **Production Dependencies ():** Clean (0 critical, 0 high). All 12 critical/high findings reside in  and transitive test/CLI tooling trees.
   - **Isolation & Compatibility Test ( / ):** Upgrading  in  reduced full-tree counts to  (eliminating  and 6 high advisories), while the remaining 5 high advisories (Usage:  [options] [command]

Options:
  -V, --version                        output the version number
  -P, --project <alias_or_project_id>  the Firebase project to use for this
                                       command
  --account <email>                    the Google account to use for
                                       authorization
  -j, --json                           output JSON instead of text, also
                                       triggers non-interactive mode
  --token <token>                      DEPRECATED - will be removed in a future
                                       major version - supply an auth token for
                                       this command
  --non-interactive                    error out of the command instead of
                                       waiting for prompts
  -i, --interactive                    force prompts to be displayed
  --debug                              print verbose debug output and keep a
                                       debug log file
  -c, --config <path>                  path to the firebase.json file to use
                                       for configuration
  -h, --help                           display help for command

Commands:
  deploy [options]                     deploy code and assets to your
                                       Firebase project
  ext                                  display information on how to use ext
                                       commands and extensions installed to
                                       your project
  help [command]                       display help information
  init [feature]                       interactively configure the current
                                       directory as a Firebase project
                                       directory
  login [options] [auth_code]          log the CLI into Firebase
  logout [email]                       log the CLI out of Firebase
  mcp|experimental:mcp                 Run the multi-modal conversational
                                       platform (MCP) server.
  open [link]                          quickly open a browser to relevant
                                       project resources
  serve [options]                      start a local server for your static
                                       assets
  target [type]                        display configured deploy targets for
                                       the current project
  use [options] [alias_or_project_id]  set an active Firebase project for
                                       your working directory
  appcheck                             manage appcheck resources
  appdistribution                      manage App Distribution resources
  apptesting                           manage apptesting resources
  apps                                 manage Firebase apps
  auth                                 manage Firebase Auth
  crashlytics                          manage Crashlytics symbols and
                                       mappings
  database                             manage Realtime Database
  emulators                            start and manage local Firebase
                                       emulators
  experiments                          enable and disable CLI experiments
  firestore                            manage Cloud Firestore resources
  functions                            manage Cloud Functions
  hosting                              manage Firebase Hosting sites and
                                       channels
  apphosting                           manage App Hosting resources
  projects                             manage Firebase projects
  remoteconfig                         manage Remote Config
  setup                                manage setup resources
  dataconnect                          manage Data Connect resources
  studio                               manage studio resources

To see more about a specific namespace or command, run:
  firebase <namespace|command> --help / ) require a breaking major downgrade to . However,  failed during  () due to a TLS/network download error ( / ) when fetching .
   - **Remediation Action:** Per governance rule A3, the breaking/incompatible upgrade was isolated and reverted to the verified compatible manifests ( / ) to preserve emulator integration stability. Full-tree audit remains an explicit open blocker awaiting compatible upstream patches or owner risk acceptance.

2. **Workstream B — Firestore Emulator Integration Verification:**
   - **Target Test:** 
   - **Execution Command:** 
> test:capacity-media-integration
> firebase emulators:exec --config ../firebase.json --only firestore --project demo-mawda-capacity-media "node --test test/integration/capacity-media-management.integration.test.js"

i  emulators: Starting emulators: firestore
i  emulators: Detected demo project ID "demo-mawda-capacity-media", emulated services will use a demo configuration and attempts to access non-emulated services for this project will fail.
i  firestore: Firestore Emulator logging to firestore-debug.log
✔  firestore: Firestore Emulator was started in standard edition.
✔  firestore: Firestore Emulator UI websocket is running on 9150.
i  Running script: node --test test/integration/capacity-media-management.integration.test.js
[32m✔ owner capacity management is observe-only, versioned and fail-closed [90m(3377.731385ms)[39m[39m
[32m✔ owner capacity endpoint reads finalized upload counters and keeps unconnected dimensions unknown [90m(87.568231ms)[39m[39m
[32m✔ authenticated foreground heartbeats feed the owner active-member measurement with server timestamps and replay throttling [90m(164.278154ms)[39m[39m
[32m✔ anonymous users cannot inflate the active-member capacity meter [90m(1.067923ms)[39m[39m
[34mℹ tests 4[39m
[34mℹ suites 0[39m
[34mℹ pass 4[39m
[34mℹ fail 0[39m
[34mℹ cancelled 0[39m
[34mℹ skipped 0[39m
[34mℹ todo 0[39m
[34mℹ duration_ms 5285.310077[39m
✔  Script exited successfully (code 0)
i  emulators: Shutting down emulators.
i  firestore: Stopping Firestore Emulator
i  hub: Stopping emulator hub
i  logging: Stopping Logging Emulator (
Error: Could not load config file ../firebase.json.).
   - **Environment Isolation:** Executed strictly against disposable emulator project  with zero connection to production  ().
   - **Result:** **PASSED** (, , , ), followed by clean emulator shutdown.

3. **Workstream C — Termux ARM64 Bionic Dart/Flutter Environment Diagnosis & Setup:**
   - **Root Cause:** Android  () Termux Bionic libc rejects the local Flutter Dart SDK binary (, compiled for GNU/Linux ) due to ELF TLS segment alignment.
   - **Environment Repair:** Installed an isolated  () Linux userspace via  () without modifying application source or signing configurations.
   - **Status:** Isolated GNU/Linux userspace ready (); local  execution inside  remains to be recorded with exit code 0 before full closure.

## 2. Cross-Workstream Regression & Compatibility Summary
- **Functions TypeScript Build (
> build
> tsc):** Verified Pass ().
- **Room Rental & Wallet Unit Tests (Error: FIREBASE_EMULATORS_EXITED_EARLY:1

Error: Could not load config file ../firebase.json.

    at ChildProcess.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/scripts/test-emulator-backup-restore.cjs:48:14)
    at Object.onceWrapper (node:events:631:26)
    at ChildProcess.emit (node:events:509:28)
    at ChildProcess._handle.onexit (node:internal/child_process:295:12)
[31m✖ functions/scripts/test-emulator-backup-restore.cjs [90m(12279.191078ms)[39m[39m
/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/scripts/test-live-media-scanner-e2e.cjs:12
  throw new Error("Set MAWDA_MEDIA_LIVE_SCANNER_E2E=1, GOOGLE_CLOUD_PROJECT and MAWDA_MEDIA_TEST_BUCKET.");
  ^

Error: Set MAWDA_MEDIA_LIVE_SCANNER_E2E=1, GOOGLE_CLOUD_PROJECT and MAWDA_MEDIA_TEST_BUCKET.
    at Object.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/scripts/test-live-media-scanner-e2e.cjs:12:9)
    at Module._compile (node:internal/modules/cjs/loader:1854:14)
    at Module._extensions..js (node:internal/modules/cjs/loader:1985:10)
    at Module.load (node:internal/modules/cjs/loader:1577:32)
    at Module._load (node:internal/modules/cjs/loader:1379:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47

Node.js v24.17.0
[31m✖ functions/scripts/test-live-media-scanner-e2e.cjs [90m(2063.954846ms)[39m[39m
/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/scripts/test-retention-storage.cjs:9
  throw new Error("Set MAWDA_RETENTION_GCS_TEST=1, GOOGLE_CLOUD_PROJECT and MAWDA_MEDIA_TEST_BUCKET.");
  ^

Error: Set MAWDA_RETENTION_GCS_TEST=1, GOOGLE_CLOUD_PROJECT and MAWDA_MEDIA_TEST_BUCKET.
    at Object.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/scripts/test-retention-storage.cjs:9:9)
    at Module._compile (node:internal/modules/cjs/loader:1854:14)
    at Module._extensions..js (node:internal/modules/cjs/loader:1985:10)
    at Module.load (node:internal/modules/cjs/loader:1577:32)
    at Module._load (node:internal/modules/cjs/loader:1379:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47

Node.js v24.17.0
[31m✖ functions/scripts/test-retention-storage.cjs [90m(902.93477ms)[39m[39m
/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/scripts/test-signed-urls-http.cjs:8
  throw new Error("Set MAWDA_MEDIA_SIGNED_URL_HTTP_TEST=1, GOOGLE_CLOUD_PROJECT and MAWDA_MEDIA_TEST_BUCKET to run this opt-in HTTP test.");
  ^

Error: Set MAWDA_MEDIA_SIGNED_URL_HTTP_TEST=1, GOOGLE_CLOUD_PROJECT and MAWDA_MEDIA_TEST_BUCKET to run this opt-in HTTP test.
    at Object.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/scripts/test-signed-urls-http.cjs:8:9)
    at Module._compile (node:internal/modules/cjs/loader:1854:14)
    at Module._extensions..js (node:internal/modules/cjs/loader:1985:10)
    at Module.load (node:internal/modules/cjs/loader:1577:32)
    at Module._load (node:internal/modules/cjs/loader:1379:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47

Node.js v24.17.0
[31m✖ functions/scripts/test-signed-urls-http.cjs [90m(856.359923ms)[39m[39m
[32m✔ specialized roles cannot contain platform, finance or owner override permissions [90m(24.988ms)[39m[39m
[32m✔ permissions require exact UID, permission, active time and resource scope [90m(5.763308ms)[39m[39m
[32m✔ owner verified authority is distinct from specialized grants [90m(1.712ms)[39m[39m
[32m✔ delegated contract signing requires a live exact-scope delegation [90m(1.482231ms)[39m[39m
[32m✔ production roster caps team at five and keeps privileged observers outside it [90m(6.550769ms)[39m[39m
[32m✔ public achievement requires independent owner approval and rights/disclosure clearance [90m(0.676384ms)[39m[39m
[32m✔ specialized grant identity is stable across scope updates and distinct by role [90m(3.059462ms)[39m[39m
[32m✔ specialized role grants cannot be saved with an empty permission list [90m(0.739692ms)[39m[39m
[32m✔ specialized grant rejects unknown permissions, wildcard scopes and duplicate values [90m(4.697538ms)[39m[39m
[32m✔ specialized grant scope checks are exact and inactive grants fail closed [90m(2.887077ms)[39m[39m
[32m✔ specialized grant rejects non-canonical and control-character resource scopes [90m(3.480923ms)[39m[39m
[32m✔ resource scopes reject surrounding whitespace and control characters [90m(3.171461ms)[39m[39m
[32m✔ owner permission delta adds and partially revokes only selected capabilities [90m(2.878384ms)[39m[39m
[32m✔ owner permission delta rejects escalation, duplicates and removal of the final permission [90m(3.653923ms)[39m[39m
[32m✔ permission evaluator fails closed for malformed persisted grants [90m(3.115ms)[39m[39m
[32m✔ specialized roles cannot receive permissions from another role family [90m(5.461154ms)[39m[39m
[32m✔ permission deltas cannot cross the assigned role's capability family [90m(1.820308ms)[39m[39m
[32m✔ delegated signing fails closed for malformed persisted delegation records [90m(1.346077ms)[39m[39m
[32m✔ permission evaluator rejects malformed owner flags and malformed context before owner bypass [90m(0.644692ms)[39m[39m
[32m✔ delegated signing rejects null or malformed argument containers without throwing [90m(0.496846ms)[39m[39m
[32m✔ production roster rejects padded, control-character and malformed member identifiers [90m(1.238461ms)[39m[39m
[32m✔ public achievement approval fails closed for null and non-boolean approval evidence [90m(0.476692ms)[39m[39m
[32m✔ advertising proposal budgets enforce supported currency precision [90m(17.781308ms)[39m[39m
[32m✔ advertising intake audit event ID is stable for a request replay [90m(0.855461ms)[39m[39m
[32m✔ advertising intake audit event ID rejects unsafe request IDs [90m(0.841616ms)[39m[39m
[32m✔ advertising intake review audit IDs are stable and scoped to request version [90m(0.853923ms)[39m[39m
[32m✔ advertising supervisor capacity is five and does not count representatives [90m(7.660307ms)[39m[39m
[32m✔ supervisor permissions are validated, unique, and deny unknown capabilities [90m(13.698231ms)[39m[39m
[32m✔ commission, payment, finance, owner countersignature and emergency withdrawal are owner-only [90m(1.278154ms)[39m[39m
[32m✔ supervisor can publish only when explicitly granted and every owner-controlled gate is satisfied [90m(2.044385ms)[39m[39m
[32m✔ representatives and ordinary members cannot perform supervisor actions [90m(1.243154ms)[39m[39m
[32m✔ delegated permission catalogue exactly matches the approved specification [90m(6.706692ms)[39m[39m
[32m✔ representative activation always requires Owner countersignature [90m(0.802231ms)[39m[39m
[32m✔ App Check global enforcement loads before callable modules [90m(22.223693ms)[39m[39m
[32m✔ Flutter initializes App Check after Firebase and before opening AuthGate [90m(4.026847ms)[39m[39m
[32m✔ Web App Check always requires the configured reCAPTCHA site key [90m(2.076385ms)[39m[39m
[32m✔ archives only events older than the five-minute safety buffer [90m(9.931462ms)[39m[39m
[32m✔ requires a locked 24-month retention policy and hardened bucket access [90m(4.658846ms)[39m[39m
[32m✔ verifies contiguous audit sequence, previous hashes and event hashes [90m(5.992231ms)[39m[39m
[32m✔ creates deterministic dated archive paths and hash-addressed redacted payloads [90m(4.901538ms)[39m[39m
[32m✔ archives every approved audit collection using deterministic immutable batch names [90m(3.383ms)[39m[39m
[32m✔ uses the exact owner-approved phrase and a stable version [90m(9.187461ms)[39m[39m
[32m✔ enforces the approved evidence byte ceilings [90m(0.574769ms)[39m[39m
[32m✔ uses canonical member identity and refuses client overrides [90m(13.329308ms)[39m[39m
[32m✔ derives an exactly-once reward ledger identity from the request ID [90m(2.062461ms)[39m[39m
[32m✔ reads MP4 version-zero and version-one movie duration from uploaded bytes [90m(13.323077ms)[39m[39m
[32m✔ accepts only the inclusive 3–5 second video duration interval [90m(6.065615ms)[39m[39m
[32m✔ requires a video track and rejects audio-only MP4 containers [90m(5.980923ms)[39m[39m
[32m✔ rejects a file whose actual video track duration disagrees with a forged movie duration [90m(5.094154ms)[39m[39m
[32m✔ rejects malformed, missing, unsupported and invalid MP4 movie headers [90m(1.93777ms)[39m[39m
[32m✔ validates an audio-only MP4 voice recording and rejects missing or overlong audio tracks [90m(1.814153ms)[39m[39m
[32m✔ enforces the owner-approved 20-second biometric audio ceiling from movie and track bytes [90m(1.630538ms)[39m[39m
[32m✔ first rejection opens attempt two after one calendar month [90m(31.547461ms)[39m[39m
[32m✔ second rejection allows one final attempt after another calendar month [90m(1.932077ms)[39m[39m
[32m✔ third rejection permanently closes sequence with no fourth attempt [90m(1.186769ms)[39m[39m
[32m✔ acceptance is terminal and member cannot review own request [90m(1.016615ms)[39m[39m
[32m✔ malformed persisted state cannot create an attempt beyond the three-attempt cap [90m(3.678461ms)[39m[39m
[32m✔ owner delay leaves request pending and blocks duplicate submissions without auto-rejection [90m(8.723154ms)[39m[39m
[32m✔ email and biometric renewal policies stay separate; biometric renewal is one calendar month [90m(1.831385ms)[39m[39m
[32m✔ calendar-month renewal is UTC-stable across leap years and month ends [90m(0.627462ms)[39m[39m
[32m✔ attempt sequence advances after rejection and resets only after the full lockout [90m(5.838769ms)[39m[39m
[32m✔ malformed attempt counters and renewal timestamps fail closed [90m(2.278461ms)[39m[39m
[32m✔ manual owner review cannot grant biometric verification or reward without cryptographic proof [90m(2.321769ms)[39m[39m
[32m✔ rejections expose two, then one, then zero attempts and lock for three months [90m(2.030538ms)[39m[39m
[32m✔ invalid status, attempt and replayed decision fail closed [90m(2.284693ms)[39m[39m
[32m✔ biometric reward callable remains closed pending the Super Owner manual-review workflow [90m(19.889231ms)[39m[39m
[32m✔ client booleans and attempt IDs cannot bypass the Super Owner manual-review gate [90m(11.14823ms)[39m[39m
[32m✔ creates deterministic 30-day server-clocked cycles [90m(16.192847ms)[39m[39m
[32m✔ rejects invalid member, sequence and server clock [90m(2.891616ms)[39m[39m
[32m✔ renewal becomes due exactly at 30 days [90m(1.225462ms)[39m[39m
[32m✔ ledger identity is cycle-specific and reward is exactly 1500 coins [90m(1.14577ms)[39m[39m
[32m✔ only an accepted Super Owner manual review for the same account is eligible [90m(8.061616ms)[39m[39m
[32m✔ legacy flags and provider-attestation-only records do not qualify as manual review [90m(1.676923ms)[39m[39m
[32m✔ missing, malformed, expired, revoked, forged and future-dated review records fail closed [90m(3.455384ms)[39m[39m
[32m✔ owner test tariff is validated and explicitly marked non-collecting [90m(15.932538ms)[39m[39m
[32m✔ invalid or live collection policy cannot pass the test-only validator [90m(3.697153ms)[39m[39m
[32m✔ gift history projection exposes only a viewer's sent or received completed gift [90m(2.945615ms)[39m[39m
[32m✔ call session pricing snapshot freezes the test-only owner policy without collection [90m(2.515308ms)[39m[39m
[32m✔ audio and video access requires a matching active, unexpired package for every participant [90m(4.759616ms)[39m[39m
[32m✔ caller remains reserved while a call is ringing [90m(13.157846ms)[39m[39m
[32m✔ pending room invitees are not reserved before they accept [90m(1.073231ms)[39m[39m
[32m✔ accepted room participants are reserved while other invitees remain pending [90m(0.53223ms)[39m[39m
[32m✔ rejected or departed participants do not retain a reservation [90m(0.548616ms)[39m[39m
[32m✔ terminal calls never reserve participants [90m(0.596615ms)[39m[39m
[32m✔ call requests accept only bounded identifiers, supported scopes and media modes [90m(19.345923ms)[39m[39m
[32m✔ call state transitions enforce caller/callee authority and terminal states [90m(2.084384ms)[39m[39m
[32m✔ signaling payloads are bounded JSON objects with monotonic sequence inputs [90m(5.050846ms)[39m[39m
[32m✔ call policy exposes conservative server-enforced expiry and signaling bounds [90m(1.543461ms)[39m[39m
[32m✔ validates owner-set call quotas and duration without supplying defaults [90m(16.687384ms)[39m[39m
[32m✔ owner can disable a call mode or leave its quota unlimited [90m(2.235385ms)[39m[39m
[32m✔ direct-call duration remains owner-configured [90m(2.427693ms)[39m[39m
[32m✔ group audio duration is fixed at five minutes regardless of owner duration policy [90m(0.580077ms)[39m[39m
[32m✔ group video duration is fixed at three minutes regardless of owner duration policy [90m(0.62523ms)[39m[39m
[32m✔ group-call duration rejects an unknown mode and scope [90m(0.663616ms)[39m[39m
[32m✔ capacity planning tier is 1,000 and active-member basis uses authenticated app heartbeats [90m(13.147616ms)[39m[39m
[32m✔ monthly media quotas remain unset until the owner configures them [90m(4.317154ms)[39m[39m
[32m✔ owner quota input accepts positive safe integers and explicit null [90m(1.92277ms)[39m[39m
[32m✔ owner quota input rejects zero, fractions, unsafe integers and unknown fields [90m(3.727693ms)[39m[39m
[32m✔ projected policy can never enable enforcement or remove core-service protection [90m(2.279384ms)[39m[39m
[32m✔ capacity measurement projects every available meter and rounds active members into 1,000-member tiers [90m(2.50177ms)[39m[39m
[32m✔ capacity measurement preserves unknowns instead of fabricating zero usage [90m(0.982461ms)[39m[39m
[32m✔ active-member heartbeats are projected independently of monthly upload-meter existence [90m(0.592923ms)[39m[39m
[32m✔ routes each supported MIME to a dedicated processor [90m(18.460231ms)[39m[39m
[32m✔ only a scanned and sanitized image derivative can be delivered [90m(1.241616ms)[39m[39m
[32m✔ scanner-clean without safe processing is never deliverable [90m(0.839923ms)[39m[39m
[32m✔ GIF, audio and video remain blocked until their own safe derivative exists [90m(0.650077ms)[39m[39m
[32m✔ documents are owner-only even if a member forges uploaderRole [90m(1.165539ms)[39m[39m
[32m✔ all owner-uploaded chat media requires a verified owner session, not just a stored role [90m(1.088077ms)[39m[39m
[32m✔ rejects path traversal, generation and hash substitution [90m(1.701461ms)[39m[39m
[32m✔ attachment role policy rejects spoofed owner flags and unsupported document formats [90m(1.575077ms)[39m[39m
[32m✔ each non-raster category requires its own exact sanitized derivative and pipeline [90m(3.775077ms)[39m[39m
[32m✔ guest uploads can only resolve to safe audio derivatives in room scope [90m(3.886846ms)[39m[39m
[32m✔ legacy conversations resolve to normal and a persisted mode is immutable [90m(19.775461ms)[39m[39m
[32m✔ normal and important text retention have exact seven and thirty day boundaries [90m(0.967385ms)[39m[39m
[32m✔ temporary expiry is fixed at first message and never moves when later messages arrive [90m(0.823615ms)[39m[39m
[32m✔ temporary mode does not independently expire individual text messages [90m(0.518769ms)[39m[39m
[32m✔ retention policy rejects invalid clocks [90m(0.995462ms)[39m[39m
[32m✔ 20% commission on 1,000 coins credits 800 and records 200 [90m(19.477461ms)[39m[39m
[32m✔ zero commission passes the full amount to the recipient [90m(0.546769ms)[39m[39m
[32m✔ fractional commission is rounded down to whole coins [90m(0.649538ms)[39m[39m
[32m✔ large safe integer amounts use exact arithmetic [90m(0.688308ms)[39m[39m
[32m✔ invalid amounts and commission rates are rejected [90m(1.117846ms)[39m[39m
[32m✔ validates fixed package and custom coin requests without accepting client-set prices [90m(22.699384ms)[39m[39m
[32m✔ owner payment instructions require bounded negotiated terms [90m(6.373308ms)[39m[39m
[32m✔ coin approval requires owner-recorded external payment proof reference and note [90m(2.293307ms)[39m[39m
[32m✔ gifted coin packages accept only a bounded recipient UID on package requests [90m(3.367461ms)[39m[39m
[32m✔ coin package gift agreement cannot change the selected package quantity or currency terms [90m(2.179693ms)[39m[39m
[32m✔ approved coin-package gift replay requires matching gift, recipient history and notification projections [90m(2.521769ms)[39m[39m
[32m✔ contract draft validation normalizes counterparty email and rejects invalid money and terms [90m(15.831ms)[39m[39m
[32m✔ contract cannot be sent before company identity, governing law and forum are complete [90m(1.733846ms)[39m[39m
[32m✔ contract content hash is deterministic regardless of object key order [90m(5.772231ms)[39m[39m
[32m✔ contract lifecycle forbids bypassing legal review and signature states [90m(2.184615ms)[39m[39m
[32m✔ counterparty signature requires verified matching identity and exact immutable version/hash [90m(3.718462ms)[39m[39m
[32m✔ company signature requires owner verification and step-up authentication [90m(5.418462ms)[39m[39m
[32m✔ a contract becomes effective only after both matching signatures [90m(1.863769ms)[39m[39m
[32m✔ validates an external creator proposal without treating it as campaign approval [90m(31.871385ms)[39m[39m
[32m✔ accepts a written proposal with a proposed budget and currency [90m(1.334384ms)[39m[39m
[32m✔ creator proposal budgets obey selected currency precision [90m(2.572923ms)[39m[39m
[32m✔ rejects insecure, credential-bearing and local URLs [90m(6.563384ms)[39m[39m
[32m✔ requires an explicit rights declaration [90m(1.820923ms)[39m[39m
[32m✔ requires an explicit quote-or-budget choice [90m(1.90823ms)[39m[39m
[32m✔ requires exactly one of quote request or proposed budget [90m(1.997846ms)[39m[39m
[32m✔ rejects empty, duplicate or oversized geographic targets [90m(2.224846ms)[39m[39m
[32m✔ accepts only the approved geographic proposal scopes [90m(2.423ms)[39m[39m
[32m✔ requires a unique request idempotency key with a safe format [90m(11.784ms)[39m[39m
[32m✔ does not accept unsupported upload mode until secure media binding is integrated [90m(0.771923ms)[39m[39m
[32m✔ direct chat ID is symmetric and a fixed-length lowercase SHA-256 digest [90m(24.591462ms)[39m[39m
[32m✔ different participant pairs receive different conversation IDs [90m(2.468615ms)[39m[39m
[32m✔ invalid participant pairs fail closed [90m(1.249231ms)[39m[39m
[32m✔ read receipt cursor advances monotonically and accepts first receipt [90m(13.531615ms)[39m[39m
[32m✔ read receipt cursor rejects invalid timestamps [90m(0.750231ms)[39m[39m
[32m✔ a message is read only when its creation time is covered by the peer cursor [90m(0.699692ms)[39m[39m
[32m✔ normalizes a valid direct message request [90m(11.307077ms)[39m[39m
[32m✔ rejects empty, oversized and malformed messages [90m(4.75377ms)[39m[39m
[32m✔ rejects media attachment fields until the dedicated scanned-media delivery path exists [90m(1.267923ms)[39m[39m
[32m✔ accepts only the three owner-approved conversation retention modes [90m(1.235384ms)[39m[39m
[32m✔ projects legacy manual switches into service-scoped policy during migration [90m(9.248ms)[39m[39m
[32m✔ validates independent manual modes without inventing prices or enabling automation [90m(2.573308ms)[39m[39m
[32m✔ fails closed for manual payment services without complete request and fulfilment workflows [90m(3.86123ms)[39m[39m
[32m✔ projects previously persisted unsupported switches as disabled [90m(0.709615ms)[39m[39m
[32m✔ rejects automated checkout until a verified provider integration is available [90m(0.695461ms)[39m[39m
[32m✔ rejects unknown services and malformed switches [90m(0.925231ms)[39m[39m
[32m✔ explicit service policy overrides legacy migration defaults [90m(0.637923ms)[39m[39m
[32m✔ proposed money amounts obey supported currency minor-unit precision [90m(13.085462ms)[39m[39m
[32m✔ empty price catalogs remain valid until the owner explicitly configures offers [90m(9.543615ms)[39m[39m
[32m✔ owner-authored coin packages and ad prices validate with selected ISO currency precision [90m(3.528539ms)[39m[39m
[32m✔ coin package validation rejects duplicate IDs, fractional values and malformed currency [90m(4.332693ms)[39m[39m
[32m✔ advertising price validation rejects invalid billing models and prices [90m(2.323ms)[39m[39m
[32m✔ bilateral call tariffs accept unset or positive even whole-coin totals [90m(2.981308ms)[39m[39m
[32m✔ bilateral call tariffs reject odd, fractional, negative, zero and non-finite totals [90m(1.122231ms)[39m[39m
[32m✔ bilateral call tariff validator rejects unknown fields [90m(0.627385ms)[39m[39m
[32m✔ email verification reward policy is disabled until owner configures it [90m(1.404307ms)[39m[39m
[32m✔ owner pricing catalogs accept owner-selected ISO 4217 currencies [90m(2.395385ms)[39m[39m
[32m✔ official economy currencies include the complete Recovery currency set with correct minor-unit precision [90m(7.523385ms)[39m[39m
[32m✔ creates deterministic server-clocked three-calendar-month cycle bound to normalized email [90m(21.827616ms)[39m[39m
[32m✔ rejects invalid identity, email, sequence and server clock [90m(2.915077ms)[39m[39m
[32m✔ renewal becomes due at exactly three calendar months using server time [90m(1.906539ms)[39m[39m
[32m✔ reward requires pending cycle, verified Auth state, unchanged email and unexpired cycle [90m(2.346153ms)[39m[39m
[32m✔ cycle-specific ledger identity prevents reward collisions and validates ids [90m(2.709923ms)[39m[39m
[32m✔ attendance policy defaults closed and rejects malformed or unsafe reward amounts [90m(13.276ms)[39m[39m
[32m✔ UTC hourly/daily periods and ISO week-year boundaries are deterministic [90m(2.698077ms)[39m[39m
[32m✔ timed-ad campaign validation bounds duration, rewards, dates and budget [90m(6.254154ms)[39m[39m
[32m✔ timed-ad heartbeat credits only sequential, visible foreground intervals [90m(3.10423ms)[39m[39m
[32m✔ timed-ad member counters are collision-resistant across underscore-separated identities [90m(12.486077ms)[39m[39m
[32m✔ timed-ad counter identity rejects invalid member and campaign identifiers [90m(2.195077ms)[39m[39m
[32m✔ coverage matrix references only provisioned personas [90m(10.059692ms)[39m[39m
[32m✔ every journey maps to an executable npm script [90m(1.632615ms)[39m[39m
[32m✔ guest journey status does not overstate unimplemented room/session behavior [90m(2.457308ms)[39m[39m
[32m✔ full member personas share the ordinary baseline while biometric adds only its dedicated capability [90m(12.308077ms)[39m[39m
[32m✔ test environment preserves hard security and financial invariants [90m(1.749154ms)[39m[39m
[32m✔ release gates cover client, backend, device, security and pilot readiness [90m(1.617154ms)[39m[39m
[32m✔ every journey has a unique ID and a repeatable non-empty scenario list [90m(3.359384ms)[39m[39m
[32m✔ validates owner-recorded payment, refund, settlement and review events [90m(6.445231ms)[39m[39m
[32m✔ rejects unsafe amounts, currency, references and missing refund evidence [90m(2.486847ms)[39m[39m
[32m✔ records payment, partial refund and settlement without allowing over-refunds [90m(6.811692ms)[39m[39m
[32m✔ reopens review after refund changes a previously reconciled balance [90m(0.714462ms)[39m[39m
[32m✔ idempotency document identity is stable and opaque [90m(3.150154ms)[39m[39m
[32m✔ featured-ad rewards remain disabled and zero until the owner configures policy [90m(21.067077ms)[39m[39m
[32m✔ validates and rejects unsafe owner reward policies [90m(1.331461ms)[39m[39m
[32m✔ rewards a qualifying visible video only under an enabled owner policy [90m(0.839153ms)[39m[39m
[32m✔ does not reward when policy is disabled [90m(0.677923ms)[39m[39m
[32m✔ does not reward withdrawn or otherwise ineligible campaigns [90m(1.287924ms)[39m[39m
[32m✔ does not reward when campaign reward budget is unavailable [90m(0.556538ms)[39m[39m
[32m✔ does not reward without server-validated foreground and visibility evidence [90m(6.942077ms)[39m[39m
[32m✔ enforces the video completion threshold [90m(1.348308ms)[39m[39m
[32m✔ enforces continuous visible time for static images [90m(3.110462ms)[39m[39m
[32m✔ enforces owner-configured daily rewarded-view and coin caps [90m(2.613847ms)[39m[39m
[32m✔ enforces the fixed ten-view per-campaign UTC-day ceiling [90m(14.939307ms)[39m[39m
[32m✔ enforces the owner-configured per-campaign rolling window cap [90m(0.540846ms)[39m[39m
[32m✔ rejects invalid server evidence rather than granting a reward [90m(2.518462ms)[39m[39m
[32m✔ campaign reward cannot exceed the owner ceiling and must fit its remaining budget [90m(3.989231ms)[39m[39m
[32m✔ featured selection defaults to non-rewarded preview mode [90m(18.923ms)[39m[39m
[32m✔ Owner-approved priority campaigns take precedence without geographic filtering [90m(1.418462ms)[39m[39m
[32m✔ fallback rotates a randomized eligible pool and does not rank by view counts [90m(0.792616ms)[39m[39m
[32m✔ withdrawn, unpaid, unapproved and expired campaigns are excluded [90m(0.634461ms)[39m[39m
[32m✔ owner can configure rotation interval and invalid inputs fail closed [90m(2.489308ms)[39m[39m
[32m✔ featured campaigns are selected independently of viewer geography [90m(1.143ms)[39m[39m
[32m✔ featured preview selection can never become a rewarded timed-ad session [90m(1.165ms)[39m[39m
[90m﹣ real Cloud Storage signed URLs enforce HTTP upload, generation precondition, read and expiry [90m(13.544385ms)[39m # Set MAWDA_GCS_HTTP_TEST_BUCKET in an isolated non-production GCS project.[39m
[32m✔ owner policy is versioned and rates are read from policy, never hard-coded [90m(14.315385ms)[39m[39m
[32m✔ missing, inactive, malformed or zero active rates fail closed [90m(4.582769ms)[39m[39m
[32m✔ owner can independently disable one call mode without inventing a price [90m(2.785769ms)[39m[39m
[32m✔ unknown runtime call modes are rejected [90m(0.712ms)[39m[39m
[32m✔ integer allocation is balanced, deterministic and assigns every remainder coin to the initiator [90m(39.930462ms)[39m[39m
[32m✔ late and early connected members receive the same share based only on final participant count [90m(4.706769ms)[39m[39m
[32m✔ billing slice freezes owner policy version and charges actual active participants [90m(6.58223ms)[39m[39m
[32m✔ integer allocation handles participant counts larger than whole-coin total deterministically [90m(3.478462ms)[39m[39m
[32m✔ maximum reservation and final settlement charge late joiners equally [90m(10.697846ms)[39m[39m
[32m✔ invalid participant sets and invalid duration fail closed [90m(1.582462ms)[39m[39m
[32m✔ guest session expires at the exact server expiry boundary [90m(9.055308ms)[39m[39m
[32m✔ guest session rejects missing, ended and malformed expiry records [90m(1.535307ms)[39m[39m
[32m✔ guest cooldown remains active until the exact rolling 24-hour boundary [90m(1.833538ms)[39m[39m
/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-admin/lib/storage/storage.js:106
        throw new error_1.FirebaseError({
        ^

FirebaseError: Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.
    at Storage.bucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-admin/lib/storage/storage.js:106:15)
    at Object.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/biometric-verification.integration.test.js:21:29)
    at Module._compile (node:internal/modules/cjs/loader:1854:14)
    at Module._extensions..js (node:internal/modules/cjs/loader:1985:10)
    at Module.load (node:internal/modules/cjs/loader:1577:32)
    at Module._load (node:internal/modules/cjs/loader:1379:12)
    at wrapModuleLoad (node:internal/modules/cjs/loader:255:19)
    at Module.executeUserEntryPoint [as runMain] (node:internal/modules/run_main:154:5)
    at node:internal/main/run_main_module:33:47 {
  errorInfo: {
    code: 'storage/invalid-argument',
    message: 'Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.'
  }
}

Node.js v24.17.0
[31m✖ functions/test/integration/biometric-verification.integration.test.js [90m(3471.786462ms)[39m[39m
[31m✖ super-owner manages versioned test-only call rates while collection stays disabled [90m(15.451692ms)[39m[39m
[31m✖ member gift history returns only sent or received completed gifts and rejects other members [90m(1.715615ms)[39m[39m
[31m✖ direct call lifecycle enforces membership, callee acceptance, sequenced signaling and termination [90m(6462.285847ms)[39m[39m
[31m✖ room call signaling is peer-targeted and one member leaving does not end the room call [90m(3.686385ms)[39m[39m
[31m✖ group room calls fail closed for public rooms and missing or expired rentals [90m(1.052ms)[39m[39m
[31m✖ expired ringing calls never expose stored signaling or ICE configuration [90m(3.365308ms)[39m[39m
[31m✖ server enforces rolling audio and video attempt quotas without charging retries [90m(1.007307ms)[39m[39m
[31m✖ server starts a non-resettable five-minute call ceiling only after both endpoints report connected [90m(1.033231ms)[39m[39m
[31m✖ group audio follows room capacity and group video is capped at four total participants [90m(0.886846ms)[39m[39m
[31m✖ room-call join admission requires creator approval and version-bound consent from both parties [90m(0.93723ms)[39m[39m
[31m✖ /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/call-signaling.integration.test.js [90m(15.33423ms)[39m[39m
[31m✖ owner capacity management is observe-only, versioned and fail-closed [90m(14.344616ms)[39m[39m
[31m✖ owner capacity endpoint reads finalized upload counters and keeps unconnected dimensions unknown [90m(2.175076ms)[39m[39m
[31m✖ authenticated foreground heartbeats feed the owner active-member measurement with server timestamps and replay throttling [90m(2.19323ms)[39m[39m
[31m✖ anonymous users cannot inflate the active-member capacity meter [90m(0.872538ms)[39m[39m
[31m✖ mode-aware sweep deletes normal text at seven days, important text at thirty days, and preserves temporary messages pending full-chat expiry [90m(14.677539ms)[39m[39m
[31m✖ five-minute chat-room media scope never touches independent media purposes [90m(1.221769ms)[39m[39m
[31m✖ legacy chat media without an expiry uses server send time rather than old upload creation time [90m(1.075615ms)[39m[39m
[31m✖ seven-day profile gallery retention removes original and preview objects but honors a legal hold [90m(1.633231ms)[39m[39m
[31m✖ expired story documents are removed from the feed while active stories remain [90m(1286.53777ms)[39m[39m
[31m✖ manual message-media deletion pending state is retried and reconciled [90m(2.466154ms)[39m[39m
[31m✖ sticker media stays outside the five-minute sweep and is deleted by the isolated hourly lifecycle [90m(1.689154ms)[39m[39m
[31m✖ temporary direct chat is fully deleted four hours after its first message regardless of later messages [90m(1.687ms)[39m[39m
[31m✖ temporary chat legal hold prevents full conversation deletion [90m(1.603693ms)[39m[39m
[31m✖ media expiry tombstones delivery and hides the linked message before Storage destruction [90m(1.815308ms)[39m[39m
[31m✖ fixed coin-package gifting verifies recipient, freezes terms and atomically credits recipient with replay integrity [90m(19.460539ms)[39m[39m
[31m✖ member block and unblock are server-authorized, idempotent state updates [90m(21.800231ms)[39m[39m
[31m✖ member inbox is recent, unread-aware, and hides conversations when either side blocks [90m(1.442153ms)[39m[39m
[31m✖ direct text is protected from manual deletion by either participant [90m(1.104385ms)[39m[39m
[31m✖ direct text cannot be deleted for everyone and notifications remain intact [90m(1.321539ms)[39m[39m
[31m✖ direct delete-for-everyone denies peer and refuses media records without deleting them [90m(2.909539ms)[39m[39m
[31m✖ room text is protected from manual deletion by sender and recipient [90m(2.851462ms)[39m[39m
[31m✖ room delete-for-everyone refuses media records rather than orphaning Storage objects [90m(2.838846ms)[39m[39m
[31m✖ direct and room delete-for-everyone erase original and sanitized media generations [90m(2.567769ms)[39m[39m
[31m✖ a legal hold hides the message while preventing media erasure; retry after release completes deletion [90m(1.640385ms)[39m[39m
[31m✖ delete-for-everyone erases video, audio and document assets in one message [90m(2.071615ms)[39m[39m
[31m✖ delete-for-me hides media only for the requester and preserves the shared cloud object [90m(5.233461ms)[39m[39m
[31m✖ manual deletion re-sweeps canonical Storage paths after a retention tombstone [90m(1.12423ms)[39m[39m
[31m✖ direct-message incremental cursors handle timestamp ties and deletion reconciliation [90m(1.327ms)[39m[39m
[31m✖ expired temporary chats are hidden and reject new messages before the scheduled purge [90m(1.151923ms)[39m[39m
[31m✖ fresh email link renewal credits 500 coins once and starts the next three-calendar-month cycle [90m(13.756308ms)[39m[39m
[31m✖ attendance rewards are server-policy gated, UTC-period idempotent and ledger-atomic [90m(16.535384ms)[39m[39m
[31m✖ timed advertisements require foreground heartbeat duration and pay once [90m(1.548692ms)[39m[39m
[31m✖ campaigns can bind only approved owner-uploaded advertisement media [90m(1.223385ms)[39m[39m
[31m✖ timed-ad reward is withheld if its approved creative is revoked before completion [90m(1.332ms)[39m[39m
[31m✖ abandoned expired ad sessions release their reserved campaign budget [90m(1.702077ms)[39m[39m
[31m✖ concurrent members cannot reserve the same final ad reward budget [90m(2.995077ms)[39m[39m
[31m✖ distinct member/campaign pairs with colliding legacy IDs keep independent reward limits [90m(3.721538ms)[39m[39m
[31m✖ active reward-ad discovery endpoints filter expired campaigns before applying their result limits [90m(3.098769ms)[39m[39m
[31m✖ standard ads are geographically filtered and featured inventory is rejected from the timed-ad pipeline [90m(1.493846ms)[39m[39m
[31m✖ advertiser financial events are owner-only, immutable, multi-receipt and idempotent [90m(16.562385ms)[39m[39m
[31m✖ featured-ad reward policy is owner-only, versioned, audited and rejects stale or invalid updates [90m(10.973231ms)[39m[39m
[31m✖ featured-ad reward completion atomically commits one claim, wallet ledger, daily counter and campaign spend [90m(13.032077ms)[39m[39m
[31m✖ featured-ad reward completion rejects a ledger without a matching claim receipt or completed session [90m(2.767154ms)[39m[39m
[31m✖ anonymous guests must acknowledge as guests and cannot use member acknowledgement [90m(9.259154ms)[39m[39m
[31m✖ password-authenticated members must acknowledge as members [90m(1.066154ms)[39m[39m
[31m✖ guest onboarding stores no age and grants only active all-ages public-room text access [90m(18.513231ms)[39m[39m
[31m✖ ending a guest session removes memberships across multiple query pages [90m(2.709ms)[39m[39m
[31m✖ scheduled cleanup retries a pending guest session and finalizes it only after removing memberships [90m(1.211923ms)[39m[39m
[31m✖ members cannot create PDF chat or room upload intents [90m(6036.593539ms)[39m[39m
[31m✖ only a fresh MFA-authenticated platform owner may create PDF chat and room upload intents [90m(419.663385ms)[39m[39m
[31m✖ owner media privileges require the owner claim UID to match the authenticated UID [90m(1360.861923ms)[39m[39m
[31m✖ owner media listing succeeds and writes a success audit event [90m(1546.761461ms)[39m[39m
[31m✖ ordinary member is denied and the denial is audited [90m(964.525539ms)[39m[39m
[31m✖ anonymous guest is denied and the denial is audited [90m(685.532693ms)[39m[39m
[31m✖ owner with stale MFA is denied and the denial is audited [90m(666.351077ms)[39m[39m
[31m✖ owner invalid filters are rejected and audited [90m(727.258231ms)[39m[39m
[31m✖ finalize callable accepts a matching quarantined PNG and audits the result [90m(827.791693ms)[39m[39m
[31m✖ story upload requires and preserves its explicit expiry as the retention deadline [90m(3.193769ms)[39m[39m
[31m✖ custom avatar and cover uploads receive a 30-day expiry after validation [90m(1.708692ms)[39m[39m
[31m✖ finalize callable rejects and deletes a file whose bytes contradict its declared type [90m(617.991077ms)[39m[39m
[31m✖ upload intent reserves per-user quota atomically and audits the capability issuance [90m(2.470769ms)[39m[39m
[31m✖ upload intent rejects a user who has exhausted the concurrent upload quota [90m(1155.280924ms)[39m[39m
[31m✖ signed upload intent binds exact byte range and create-only precondition; emulator finalization succeeds [90m(2.665307ms)[39m[39m
[32m✔ legacy owner inspection URL is disabled; the authenticated streaming endpoint rejects missing credentials [90m(5.306769ms)[39m[39m
[31m✖ owner receives only a hash-verified WebP derivative and never a Storage URL [90m(1.320307ms)[39m[39m
[31m✖ safe preview rejects stale generations and never falls back to original quarantine bytes [90m(1.435384ms)[39m[39m
[31m✖ scheduled cleanup deletes abandoned quarantine objects and releases active quota [90m(1205.52677ms)[39m[39m
[31m✖ missing-object cleanup retains quota until a delayed recheck confirms no late upload [90m(1815.725154ms)[39m[39m
[31m✖ signed upload transport rejects bytes larger than the exact quota reservation [90m(2.295307ms)[39m[39m
[31m✖ stories publish only after malware approval and active public stories appear in feed [90m(865.556847ms)[39m[39m
[31m✖ story publication rejects media that remains quarantined pending malware scan [90m(1627.885538ms)[39m[39m
[31m✖ safe gif attachment links and delivers only after its dedicated processor [90m(1287.893539ms)[39m[39m
[31m✖ safe audio attachment links and delivers only after its dedicated processor [90m(910.967462ms)[39m[39m
[31m✖ safe video attachment links and delivers only after its dedicated processor [90m(981.578461ms)[39m[39m
[31m✖ safe document attachment links and delivers only after its dedicated processor [90m(888.267077ms)[39m[39m
[31m✖ Media Saver is receiver-usable, rechecks entitlement per save, and does not extend retention [90m(1075.820539ms)[39m[39m
[31m✖ safe image can be linked to a direct message and delivered only to its participant [90m(1140.368615ms)[39m[39m
[31m✖ safe image can be linked to a room message; non-members cannot retrieve it [90m(494.539384ms)[39m[39m
[31m✖ an image attachment cannot be linked twice or use a forged owner role [90m(596.476539ms)[39m[39m
[31m✖ expired chat media retention blocks issuing a fresh signed delivery URL [90m(457.520924ms)[39m[39m
[31m✖ active legal hold blocks permanent media deletion [90m(4.399385ms)[39m[39m
[31m✖ malicious scanner callback rejects the asset, audits the verdict and deletes only the pinned quarantine generation [90m(2.800539ms)[39m[39m
[31m✖ scanner error callback returns retryable 503 without changing quarantined asset [90m(766.173923ms)[39m[39m
[31m✖ media legal-hold placement and permanent deletion serialize safely under a concurrent race [90m(1.806154ms)[39m[39m
[31m✖ manual-deletion tombstone retry sweeps a late safe derivative by exact object name [90m(0.881923ms)[39m[39m
[31m✖ room message reads fail closed when the member account is suspended despite retained membership [90m(913.181154ms)[39m[39m
[31m✖ biometric upload intents bind one audio and one video asset to an open member request [90m(1193.269461ms)[39m[39m
[31m✖ owner legal hold suspends exact chat-media expiry and release restores the original deadline [90m(18.373923ms)[39m[39m
[31m✖ active legal hold protects every typed derivative; release deletes them and late replay is reconciled [90m(1.374154ms)[39m[39m
[31m✖ member selects a clean custom avatar; old asset receives a bounded superseded deadline [90m(11.667077ms)[39m[39m
[31m✖ expired current avatar falls back to Mawda default before exact media deletion [90m(2.966538ms)[39m[39m
[31m✖ member can reset a selected avatar to the default while superseding the old asset safely [90m(1241.020615ms)[39m[39m
[31m✖ profile media URL callable returns default for an unset slot and denies private profiles to others [90m(6.6ms)[39m[39m
[31m✖ profile gallery lists only through the authenticated visibility gate [90m(7.40123ms)[39m[39m
[31m✖ avatar expiry applies Mawda default during a legal hold but delays object erasure until release [90m(3.240923ms)[39m[39m
[31m✖ owner message legal hold suspends seven-day text deletion and release resumes it [90m(8.615153ms)[39m[39m
[31m✖ owner audit export pages preserve sequence, redact raw text and retain integrity hashes [90m(16.084385ms)[39m[39m
[31m✖ owner free grant is MFA-gated, audited, coin-neutral, idempotent and repeatable [90m(14.224539ms)[39m[39m
[31m✖ bulk owner grants report partial failures and safely replay successful targets [90m(3.093846ms)[39m[39m
[32m✔ bulk owner grant rejects duplicate target IDs and unsupported duration values [90m(10.510385ms)[39m[39m
[31m✖ premium profile features enforce entitlements, count unique views, and rank boosts safely [90m(16.274154ms)[39m[39m
[31m✖ real store purchases flow into the member profile and disappear when their entitlement expires [90m(4.202769ms)[39m[39m
[31m✖ concurrent retries of the same store purchase debit the wallet only once [90m(3.052538ms)[39m[39m
[31m✖ member FCM tokens are scoped, hashed, replaceable and deactivatable [90m(16.362154ms)[39m[39m
[31m✖ incomplete member profiles cannot register push tokens [90m(1.239385ms)[39m[39m
[31m✖ room event lifecycle is owner-controlled, age-scoped and RSVP-idempotent [90m(11.611461ms)[39m[39m
[31m✖ room rental plans are editable only by MFA owner and expose versioned published prices [90m(11.266154ms)[39m[39m
[31m✖ member room rental debits atomically, renews idempotently, transfers and closes with audit trail [90m(4.775154ms)[39m[39m
[31m✖ scheduled rental expiry freezes for grace period then closes without deleting records [90m(3.321538ms)[39m[39m
[31m✖ safety report, owner decision, member appeal and owner appeal resolution are private and idempotent [90m(9.503692ms)[39m[39m
[31m✖ Admin Media and general production supervisor assignments enforce five seats independently [90m(21.809769ms)[39m[39m
[31m✖ concurrent owner assignments cannot oversubscribe the fifth Admin Media seat [90m(2.655923ms)[39m[39m
[31m✖ Team Production Supervisor remains open-ended [90m(1.006384ms)[39m[39m
[31m✖ published sticker lifecycle supports catalog, direct send, idempotent replay and expiry denial [90m(16.315077ms)[39m[39m
[31m✖ store catalog owner edits are version-checked and atomically audited [90m(16.590692ms)[39m[39m
[31m✖ store gift debits sender and grants recipient once with immutable terms [90m(9.216077ms)[39m[39m
[31m✖ seeded Mawdda member personas can transact with each other inside the isolated lab [90m(12.448539ms)[39m[39m
[31m✖ coin transfer atomically writes both wallet ledgers and platform commission; retries are idempotent [90m(11.442385ms)[39m[39m
[31m✖ coin transfer rejects a suspended account and leaves both balances unchanged [90m(2.915154ms)[39m[39m
[31m✖ coin transfer rejects an ineligible recipient and insufficient sender balance without partial writes [90m(3.079077ms)[39m[39m
[31m✖ store purchase atomically charges, records receipt and ledger, grants entitlement, and is idempotent [90m(3.841615ms)[39m[39m
[31m✖ owner catalog publication fails closed on a corrupt prior version [90m(1.817231ms)[39m[39m
[31m✖ owner catalog seeds approved features as ready while keeping purchases disabled [90m(1.084923ms)[39m[39m
[31m✖ owner economy pricing never seeds commercial defaults and publishes immutable per-service policy versions [90m(1.448615ms)[39m[39m
[32m✔ owner authority is bound to the single canonical owner UID [90m(3.339923ms)[39m[39m
[31m✖ manual coin package request issues no coins until owner verifies external payment; approval is atomic and idempotent [90m(4.706539ms)[39m[39m
[31m✖ custom coin request is negotiated manually and a withdrawn request cannot be credited [90m(4.89477ms)[39m[39m
[31m✖ owner live streams are scoped to owner direct chats or active rooms and are idempotent [90m(4.649615ms)[39m[39m
[31m✖ every shipped premium store category charges once and grants its matching entitlement [90m(3.474077ms)[39m[39m
[31m✖ owner wallet reconciliation is read-only and reports unorderable history as incomplete [90m(1.083ms)[39m[39m
[31m✖ store catalog version refuses increment beyond the safe integer boundary [90m(0.917538ms)[39m[39m
[32m✔ legal portal access fails closed for missing identity or empty configuration [90m(5.506385ms)[39m[39m
[32m✔ legal portal access allows only an exact configured web App ID [90m(0.649769ms)[39m[39m
[32m✔ native Android and iOS App IDs are hard-denied even if misconfigured in the allowlist [90m(0.563616ms)[39m[39m
[32m✔ multiple explicitly configured portal app IDs are matched exactly [90m(0.62ms)[39m[39m
[32m✔ ordinary room members cannot send any links [90m(27.899384ms)[39m[39m
[32m✔ approved roles and private chats can use only approved HTTPS platform hosts [90m(13.150769ms)[39m[39m
[32m✔ biometrically verified members receive the same free approved-link permission [90m(8.049ms)[39m[39m
[32m✔ rejects unapproved domains, deceptive hosts, credentials and insecure schemes [90m(4.182539ms)[39m[39m
[32m✔ rejects common dot obfuscation [90m(1.020692ms)[39m[39m
[32m✔ platform owner may send links to any domain using safe web schemes [90m(1.500077ms)[39m[39m
[32m✔ accepts only Mawdda-owned secure SFU/TURN configuration with secret references [90m(22.942461ms)[39m[39m
[32m✔ validates TURN ICE URLs without accepting whitespace, malformed endpoints or silent fallback [90m(11.658538ms)[39m[39m
[32m✔ does not declare readiness from configuration without live health evidence [90m(1.2ms)[39m[39m
[32m✔ requires fresh deployment-bound SFU, TURN, TLS and capacity health [90m(1.062154ms)[39m[39m
[32m✔ rejects stale, future-dated and cross-deployment health evidence [90m(0.948615ms)[39m[39m
[32m✔ disabled media plane remains unavailable even when every health check passes [90m(0.675077ms)[39m[39m
[32m✔ abandoned upload cleanup waits for URL expiry plus a full grace period [90m(11.387692ms)[39m[39m
[32m✔ cleanup eligibility rejects invalid timestamps and grace periods [90m(1.229ms)[39m[39m
[32m✔ quota gates reject count, daily bytes and active quarantine overflow [90m(10.93223ms)[39m[39m
[32m✔ upload-intent expiry is deterministic [90m(0.720923ms)[39m[39m
[32m✔ only a fresh, generation-bound scanner verdict is accepted [90m(1.060616ms)[39m[39m
[32m✔ trusted media callback expects the purpose-aware audio pipeline contract [90m(8.623308ms)[39m[39m
[32m✔ trusted media callback keeps the established non-audio derivative contracts [90m(0.620308ms)[39m[39m
[32m✔ safe derivative categories accept only purposes allowed by the media upload policy [90m(0.834539ms)[39m[39m
[32m✔ media legal hold requires authority, basis, reference and ordered review/end dates [90m(20.114154ms)[39m[39m
[32m✔ media legal hold rejects malformed scope and invalid dates [90m(1.643154ms)[39m[39m
[32m✔ media quota enforces concurrent count, active bytes, UTC daily bytes and upload count [90m(21.754077ms)[39m[39m
[32m✔ daily media quota resets at UTC day boundary but active reservations remain [90m(0.729923ms)[39m[39m
[32m✔ quota release decrements active reservations and fails closed on inconsistent state [90m(1.083692ms)[39m[39m
[32m✔ scanner webhook HMAC is verified and rejects absent or weak secrets [90m(14.483616ms)[39m[39m
[32m✔ scanner verdict binds provider, object generation, hash and freshness [90m(2.663462ms)[39m[39m
[32m✔ scanner verdict accepts a fully bound safe WebP derivative and rejects partial or unsafe paths [90m(2.591308ms)[39m[39m
[32m✔ scanner callback validates exact GIF, audio, video and flattened-PDF derivative contracts [90m(13.283154ms)[39m[39m
[32m✔ scanner malicious and error verdicts are valid only without safe derivatives [90m(2.989ms)[39m[39m
[32m✔ scanner callback validates clean biometric media and defers advertisement purpose authorization to the media contract [90m(4.480077ms)[39m[39m
[32m✔ scanner callback enforces the 60-second audio derivative limit and rejects absent, overlong or malformed duration [90m(3.916615ms)[39m[39m
[32m✔ media policy allowlists supported types and applies per-category size caps [90m(6.156077ms)[39m[39m
[32m✔ upload request rejects unsafe names, unsupported types and invalid sizes [90m(11.230154ms)[39m[39m
[32m✔ story media requires an explicit future expiry and rejects expiry metadata for other purposes [90m(0.991692ms)[39m[39m
[32m✔ file signature detection identifies GIF, PNG, JPEG, WebP, PDF, MP4, OGG and WAV [90m(1.345769ms)[39m[39m
[32m✔ signature mismatch cannot be mistaken for an allowed media format [90m(0.837231ms)[39m[39m
[32m✔ uploader classification trusts Firebase Auth provider claims, not client fields [90m(0.644923ms)[39m[39m
[32m✔ signed media URLs receive bounded purpose-specific expirations [90m(0.846693ms)[39m[39m
[32m✔ role-aware attachment policy reserves documents for the verified platform owner [90m(2.814231ms)[39m[39m
[32m✔ advertisement creatives are limited to owner-uploaded images, GIFs and video [90m(11.720538ms)[39m[39m
[32m✔ biometric uploads require a request binding and permit only member audio/video [90m(6.253ms)[39m[39m
[32m✔ active and legacy profiles are in good standing [90m(13.880384ms)[39m[39m
[32m✔ suspended, banned, and unknown explicit states fail closed [90m(1.162231ms)[39m[39m
[32m✔ malformed member records fail closed [90m(0.549462ms)[39m[39m
[32m✔ defaults to the latest-page direction with a bounded page size [90m(16.901923ms)[39m[39m
[32m✔ encodes and decodes stable timestamp plus document-id cursors [90m(1.796923ms)[39m[39m
[32m✔ document IDs make cursors distinct when timestamps are equal [90m(2.541231ms)[39m[39m
[32m✔ rejects invalid sizes, malformed cursors and conflicting directions [90m(7.650231ms)[39m[39m
[32m✔ rejects unsafe cursor values before encoding [90m(2.378538ms)[39m[39m
[32m✔ accepts bounded partial edits and trims text [90m(19.558385ms)[39m[39m
[32m✔ rejects attempts to edit protected fields such as coins, age or username [90m(1.609616ms)[39m[39m
[32m✔ allows dating from 16 and restricts marriage to adults during profile edits [90m(1.016231ms)[39m[39m
[32m✔ profile edits cannot clear required interests or goals [90m(0.868077ms)[39m[39m
[32m✔ rejects invalid and oversized profile values [90m(1.240308ms)[39m[39m
[32m✔ accepts the approved gender and marital-status profile fields [90m(0.854538ms)[39m[39m
[32m✔ profile visibility is private unless explicitly public [90m(8.810769ms)[39m[39m
[32m✔ public projection returns only the approved profile allowlist [90m(7.598077ms)[39m[39m
[32m✔ display name falls back safely and text is bounded [90m(1.601769ms)[39m[39m
[32m✔ only the owner or an explicitly public member profile can be viewed [90m(1.621231ms)[39m[39m
[32m✔ public projection revalidates social links and drops unapproved stored values [90m(3.964923ms)[39m[39m
[32m✔ public projection omits malformed social-link containers [90m(0.582384ms)[39m[39m
[32m✔ coin balance is visible only to the profile owner or sole Super Owner [90m(1.906077ms)[39m[39m
[32m✔ normalizes usernames consistently [90m(10.206692ms)[39m[39m
[32m✔ rejects usernames outside the safe registry format [90m(1.268692ms)[39m[39m
[32m✔ requires an explicitly configured minimum age [90m(1.248615ms)[39m[39m
[32m✔ allows social and dating goals from 16 while restricting marriage to adults [90m(11.997154ms)[39m[39m
[32m✔ validates profile fields and age policy [90m(3.955615ms)[39m[39m
[32m✔ rejects unsupported gender and marital-status values [90m(0.804692ms)[39m[39m
[32m✔ requires at least one interest and one purpose [90m(0.927693ms)[39m[39m
[32m✔ rejects malformed interest and goal collections [90m(0.770077ms)[39m[39m
[32m✔ rejects unrecognized free-text goals instead of allowing age-policy bypass [90m(0.977847ms)[39m[39m
[32m✔ only the same authenticated member with completed profile and Super Owner accepted review can edit links [90m(16.505231ms)[39m[39m
[32m✔ expired, revoked, pending, malformed, missing and cross-account review lease denies link editing [90m(1.014077ms)[39m[39m
[32m✔ profile links require completed profile and Super Owner review bound to the profile account [90m(0.904846ms)[39m[39m
[32m✔ members may clear links after expiry or revocation [90m(0.564923ms)[39m[39m
[32m✔ accepts only HTTPS URLs on the matching official provider domains [90m(12.817615ms)[39m[39m
[32m✔ rejects deceptive hosts, unsafe schemes, credentials and unknown providers [90m(4.30577ms)[39m[39m
[32m✔ empty values remove links and malformed stored values are omitted on projection [90m(1.214769ms)[39m[39m
[32m✔ only the same-account Super Owner manual review permits publishing and revealing links [90m(2.010461ms)[39m[39m
[32m✔ expired, revoked, legacy and incomplete manual-review records deny publication but allow clearing/hiding [90m(1.015692ms)[39m[39m
[32m✔ message legal hold accepts only exact direct-chat and room message paths [90m(8.694769ms)[39m[39m
[32m✔ message legal hold requires bounded authority and ordered review/end dates [90m(2.837231ms)[39m[39m
[32m✔ accepts explicitly marked non-production names, including nonprod and nonproduction [90m(12.316923ms)[39m[39m
[32m✔ rejects production-like names even when they also contain a test marker [90m(0.559077ms)[39m[39m
[32m✔ rejects missing, blank, whitespace-padded and unmarked names [90m(0.579077ms)[39m[39m
[32m✔ owner operations require owner claim, second factor and recent authentication [90m(6.738846ms)[39m[39m
[32m✔ owner audit hashes are stable regardless of object key insertion order [90m(17.085231ms)[39m[39m
[32m✔ verifies a complete hash-linked owner audit chain and its pinned head [90m(6.975153ms)[39m[39m
[32m✔ detects event edits and previous-hash tampering [90m(1.582769ms)[39m[39m
[32m✔ detects missing sequence entries and a changed chain head [90m(0.838385ms)[39m[39m
[32m✔ rejects non-finite and unsupported audit payload values [90m(3.229231ms)[39m[39m
[32m✔ audit export validates bounded pagination and optional filters [90m(14.168308ms)[39m[39m
[32m✔ audit export rejects invalid cursors, page sizes and time windows [90m(2.712692ms)[39m[39m
[32m✔ audit export redacts credentials, signed URLs and user-generated content recursively [90m(4.407461ms)[39m[39m
[32m✔ accepts owner review without requiring a reason or case [90m(28.501923ms)[39m[39m
[32m✔ keeps an optional reason as audit context [90m(1.88277ms)[39m[39m
[32m✔ rejects optional audit context longer than five hundred characters [90m(1.354769ms)[39m[39m
[32m✔ defaults owner review page size to fifty [90m(0.66977ms)[39m[39m
[32m✔ rejects malformed conversation identifiers [90m(0.749154ms)[39m[39m
[32m✔ rejects invalid or excessive page sizes [90m(0.994846ms)[39m[39m
[32m✔ owner participation accepts only the three approved display labels [90m(1.48ms)[39m[39m
[32m✔ owner participation rejects malformed chat, message text, and idempotency keys [90m(2.949847ms)[39m[39m
[32m✔ owner message review accepts a validated continuation cursor [90m(1.566461ms)[39m[39m
[32m✔ owner message review rejects malformed continuation cursors [90m(1.354231ms)[39m[39m
[32m✔ owner conversation pagination is member-scoped and bounded [90m(0.885615ms)[39m[39m
[32m✔ owner conversation pagination rejects invalid member, page size and cursor [90m(3.683769ms)[39m[39m
[32m✔ owner message cursors round-trip timestamp and message identity [90m(1.521846ms)[39m[39m
[32m✔ owner message cursor decoder rejects malformed, noncanonical and unsafe tokens [90m(1.395077ms)[39m[39m
[32m✔ announced owner review accepts an explicit bounded notice and idempotency key [90m(0.571307ms)[39m[39m
[32m✔ announced owner review rejects malformed chat, short/long notice and request IDs [90m(1.342231ms)[39m[39m
[32m✔ announced review requires a valid owner notice message identifier [90m(1.343769ms)[39m[39m
[32m✔ accepts HTTPS owner stream links and classifies known official provider domains [90m(44.249ms)[39m[39m
[32m✔ rejects unsafe schemes, credentials, local/IP hosts, nonstandard ports and shorteners [90m(7.269846ms)[39m[39m
[32m✔ rejects malformed, overlong and control-character URLs and unbounded text [90m(2.762769ms)[39m[39m
[32m✔ Mawdda initial planning profile targets 1,000 MAU and a $10 monthly billable ceiling [90m(10.438847ms)[39m[39m
[32m✔ planning profile is explicitly not represented as live billing enforcement [90m(1.871769ms)[39m[39m
[32m✔ Firebase no-cost planning baselines are project-level service allowances [90m(1.729923ms)[39m[39m
[32m✔ general Admin sequence is open-ended and monotonic [90m(14.486692ms)[39m[39m
[32m✔ Admin Media and general production each have five independent seats [90m(2.334539ms)[39m[39m
[32m✔ Team Production Supervisor is open-ended and distinct [90m(0.596846ms)[39m[39m
[32m✔ role seat capacity guard blocks a sixth Admin Media or general production supervisor [90m(1.244615ms)[39m[39m
[32m✔ Admin N sequence is permanent while fixed five-seat numbering reuse remains unresolved [90m(0.993538ms)[39m[39m
[32m✔ canonical governance documents use one owner and supervisor terminology [90m(40.185231ms)[39m[39m
[32m✔ README links the canonical administrative terminology source [90m(2.896385ms)[39m[39m
[32m✔ accepts the exact current policy revision and supported locale [90m(17.037924ms)[39m[39m
[32m✔ rejects stale policy versions and mismatched hashes [90m(1.567ms)[39m[39m
[32m✔ accepts only supported locales and member or guest actor type [90m(1.183308ms)[39m[39m
[32m✔ rejects missing, oversized, or malformed app versions [90m(1.788ms)[39m[39m
[32m✔ Flutter privacy notice version and body hash match the backend policy constants [90m(7.842231ms)[39m[39m
[32m✔ accepts an explicitly disabled policy with a valid minimum age [90m(11.599384ms)[39m[39m
[32m✔ accepts an explicitly enabled policy with a valid minimum age [90m(1.520923ms)[39m[39m
[32m✔ accepts the supported minimum and maximum age boundaries [90m(3.642462ms)[39m[39m
[32m✔ rejects a missing or non-boolean registration switch [90m(0.830692ms)[39m[39m
[32m✔ rejects missing, fractional, non-finite and out-of-range minimum ages [90m(1.070154ms)[39m[39m
[32m✔ chat media retention is exactly four hours from validated upload finalization [90m(13.391308ms)[39m[39m
[32m✔ retention purpose sets are isolated by lifecycle [90m(4.079308ms)[39m[39m
[32m✔ sticker media retention is exactly one hour and expires at the boundary [90m(0.637769ms)[39m[39m
[32m✔ legacy/default normal chat text retention remains exactly seven days [90m(0.587384ms)[39m[39m
[32m✔ retention clock rejects invalid timestamps and durations [90m(3.834846ms)[39m[39m
[32m✔ only direct and room message documents are eligible for mode-aware text deletion [90m(1.461538ms)[39m[39m
[32m✔ active media legal holds suspend exact-asset deletion fail-closed [90m(6.470385ms)[39m[39m
[32m✔ late finalized media is deleted only when its exact object path is recorded [90m(2.445923ms)[39m[39m
[32m✔ production retention requires explicit enablement and an exact project allowlist [90m(1.378462ms)[39m[39m
[32m✔ non-production retention still requires explicit enablement [90m(0.989307ms)[39m[39m
[32m✔ active private rented room with matching live rental is eligible [90m(19.341615ms)[39m[39m
[32m✔ public, non-rented, or inactive rooms are rejected [90m(0.826385ms)[39m[39m
[32m✔ missing, mismatched, or inactive rental records are rejected [90m(0.649231ms)[39m[39m
[32m✔ room or rental expiry at or before server time is rejected [90m(1.224923ms)[39m[39m
[32m✔ malformed timestamps and invalid clocks fail closed [90m(0.866769ms)[39m[39m
[32m✔ room-call membership snapshots fail closed unless every selected participant remains a member [90m(0.737461ms)[39m[39m
[32m✔ direct-call relationship revalidation requires the exact current two-member chat [90m(0.874384ms)[39m[39m
[32m✔ direct-call relationship revalidation rejects cross-age-class and mutual blocks [90m(0.636231ms)[39m[39m
[32m✔ direct-call relationship revalidation fails closed on missing snapshots and malformed identity [90m(1.288385ms)[39m[39m
[32m✔ normalizes scheduled announcements and stream events [90m(10.931923ms)[39m[39m
[32m✔ rejects unsafe stream URLs, hosts and invalid scheduling windows [90m(2.673538ms)[39m[39m
[32m✔ allows only scheduled to live/cancelled and live to completed transitions [90m(0.957307ms)[39m[39m
[32m✔ room audience is derived from age with a 16-year minimum [90m(13.613846ms)[39m[39m
[32m✔ members cannot cross adult/minor room audiences [90m(0.758462ms)[39m[39m
[32m✔ private rooms require an invitation and a matching audience [90m(0.521308ms)[39m[39m
[32m✔ moderator permissions are scoped and cannot grant platform privileges [90m(4.390154ms)[39m[39m
[32m✔ all-ages public rooms accept members from either member audience [90m(0.698769ms)[39m[39m
[32m✔ guest audience is unknown and can join only active all-ages public rooms [90m(0.733462ms)[39m[39m
[32m✔ all-ages label alone is insufficient without explicit guest-safety approval [90m(1.485462ms)[39m[39m
[32m✔ room rental catalogue accepts an explicitly empty owner catalogue [90m(10.216307ms)[39m[39m
[32m✔ room rental catalogue rejects malformed and oversized owner catalogues [90m(1.668538ms)[39m[39m
[32m✔ unconfigured room rental catalog is empty and disables paid room creation [90m(9.685154ms)[39m[39m
[32m✔ owner-authored room plans accept flexible durations rather than fixed commercial periods [90m(3.042384ms)[39m[39m
[32m✔ room plan validation still rejects malformed plans and commercial values [90m(3.084ms)[39m[39m
[32m✔ room rental expiry returns an exact safe millisecond timestamp [90m(6.559461ms)[39m[39m
[32m✔ room rental expiry rejects timestamps that overflow the safe integer range [90m(9.418385ms)[39m[39m
[32m✔ room rental balance rejects malformed or insufficient coin balances [90m(3.032616ms)[39m[39m
[32m✔ room rental plan validation rejects duplicate identifiers and unsafe prices [90m(2.219615ms)[39m[39m
[32m✔ experimental room rental prices remain bounded, unique, and explicitly provisional [90m(2.125769ms)[39m[39m
[32m✔ owner-configured room rental prices and durations accept safe custom terms [90m(0.966077ms)[39m[39m
[31m✖ a member can read only their own profile [90m(3.344846ms)[39m[39m
[31m✖ members cannot self-assign biometric verification or mutate server-managed profiles [90m(0.398384ms)[39m[39m
[31m✖ a member can read their own wallet ledger but cannot write it [90m(0.211692ms)[39m[39m
[31m✖ only a sender or recipient can read a transfer document [90m(0.209461ms)[39m[39m
[31m✖ platform settings and all other server-managed documents are denied [90m(0.385154ms)[39m[39m
[31m✖ media metadata and access audit collections are server-only [90m(0.223154ms)[39m[39m
[31m✖ biometric requests, playback grants and verification audit records are server-only [90m(0.236307ms)[39m[39m
[31m✖ featured-ad viewing, reward-policy, campaign-version, financial-ledger and audit paths are server-only [90m(0.324384ms)[39m[39m
[31m✖ /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js [90m(1.822538ms)[39m[39m
[31m✖ Storage denies uploads and downloads for signed-in and anonymous clients [90m(7.315461ms)[39m[39m
[31m✖ /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/storage.rules.test.js [90m(1.483692ms)[39m[39m
[32m✔ valid safety report is normalized and accepted [90m(16.156847ms)[39m[39m
[32m✔ safety report rejects self-target, unsupported category, missing context and extra fields [90m(1.802846ms)[39m[39m
[32m✔ safety report rejects short descriptions and malformed request IDs [90m(2.288923ms)[39m[39m
[32m✔ valid appeal requires a case, meaningful reason and idempotency key [90m(2.291461ms)[39m[39m
[32m✔ appeal rejects short reasons, malformed case IDs and client privilege fields [90m(4.189923ms)[39m[39m
[32m✔ owner-approved static sticker ceiling is exactly 256 KiB [90m(15.442769ms)[39m[39m
[32m✔ owner-approved animated sticker ceiling is exactly 512 KiB [90m(0.927077ms)[39m[39m
[32m✔ sticker metadata rejects invalid formats, dimensions, duration and frames [90m(0.935077ms)[39m[39m
[32m✔ sticker pack manifest rejects duplicate identifiers and strips untrusted fields [90m(7.24277ms)[39m[39m
[32m✔ sticker send request accepts bounded identifiers and rejects client URLs [90m(1.816846ms)[39m[39m
[32m✔ catalog exposes only published approved clean assets [90m(2.754693ms)[39m[39m
[32m✔ sticker message replay must match sender, media, pack and sticker identity [90m(2.028ms)[39m[39m
[32m✔ catalog rejects unapproved, unscanned and malformed asset references [90m(2.657616ms)[39m[39m
[32m✔ sticker pack count accepts the configured boundary and rejects empty or oversized packs [90m(2.040692ms)[39m[39m
[32m✔ sticker pack manifest rejects malformed identifiers and media metadata [90m(3.311077ms)[39m[39m
[32m✔ published catalog projection excludes private moderation and storage metadata [90m(0.804307ms)[39m[39m
[32m✔ projects only active catalog items with safe display fields [90m(24.605769ms)[39m[39m
[32m✔ rejects unpublished, malformed, and unsafe-price items [90m(7.653308ms)[39m[39m
[32m✔ owner catalog input requires safe identifiers, prices, category and publication state [90m(1.443077ms)[39m[39m
[32m✔ store charging stays disabled until fulfillment is explicitly ready [90m(0.875077ms)[39m[39m
[32m✔ only shipped premium profile consumers can be explicitly enabled for purchase [90m(2.280692ms)[39m[39m
[32m✔ voice and video call plans have shipped server fulfillment but remain unpublished by default [90m(1.019308ms)[39m[39m
[32m✔ unpriced owner catalog drafts remain displayable but cannot be purchased [90m(1.108ms)[39m[39m
[32m✔ store duration may be omitted or explicitly cleared by the owner [90m(0.674769ms)[39m[39m
[32m✔ Super Owner may configure custom product durations within the safe ten-year ceiling [90m(1.765231ms)[39m[39m
[32m✔ every seeded shop item has a provisional price and any temporary term is bounded [90m(3.192616ms)[39m[39m
[32m✔ Media Saver is a server-fulfilled owner-priced catalog category with fixed approved durations [90m(2.691616ms)[39m[39m
[32m✔ gift replay is bound to sender, recipient, item, price and completed state [90m(8.155385ms)[39m[39m
[32m✔ gift recipient eligibility requires a completed active non-guest member profile [90m(0.818461ms)[39m[39m
[32m✔ timed gifts extend from the later of server now and active expiry [90m(1.050461ms)[39m[39m
[32m✔ a permanent active entitlement cannot be shortened by a timed gift [90m(0.524847ms)[39m[39m
[32m✔ permanent catalog items stay permanent and invalid durations fail closed [90m(1.802462ms)[39m[39m
[32m✔ malformed active entitlement expiry fails closed instead of granting guessed time [90m(0.900308ms)[39m[39m
[32m✔ coin purchase uses safe integer arithmetic and refuses insufficient balance [90m(11.137462ms)[39m[39m
[32m✔ permanent active entitlements prevent duplicate purchases [90m(0.831077ms)[39m[39m
[32m✔ temporary entitlement expires exactly at its server expiry and can later renew [90m(0.952616ms)[39m[39m
[32m✔ store purchase rejects stale or malformed client price confirmations [90m(0.632923ms)[39m[39m
[32m✔ profile entitlement projection exposes only active VIP and newest active title [90m(14.010461ms)[39m[39m
[32m✔ profile entitlement projection hides expired, revoked, and malformed entitlements [90m(3.89577ms)[39m[39m
[32m✔ purchase idempotency requires the same member, item, price and catalog version [90m(1.702154ms)[39m[39m
[32m✔ test persona catalogue has unique stable IDs and complete profile requirements [90m(8.045538ms)[39m[39m
[32m✔ guest persona has one hour per rolling 24 hours and limited public-room participation [90m(4.372924ms)[39m[39m
[32m✔ email and biometric member personas cannot inherit owner authority [90m(0.713231ms)[39m[39m
[32m✔ owner test persona requires MFA and cannot mutate production [90m(0.921616ms)[39m[39m
[32m✔ member media policy denies documents while preserving owner-only document exchange [90m(1.674462ms)[39m[39m
[32m✔ payments remain sandbox-only and biometric fixture is not hardware proof [90m(1.234385ms)[39m[39m
[32m✔ every persona has a complete, age-safe isolated profile fixture [90m(2.163693ms)[39m[39m
[32m✔ accepts matching production and non-production Firebase identities [90m(28.429615ms)[39m[39m
[32m✔ rejects a mismatched explicit production alias [90m(2.417538ms)[39m[39m
[32m✔ rejects a production default alias [90m(1.026461ms)[39m[39m
[32m✔ rejects a FlutterFire production project mismatch [90m(0.893538ms)[39m[39m
[32m✔ rejects an unregistered production Web app ID [90m(1.118693ms)[39m[39m
[32m✔ rejects placeholder production credentials without exposing their values [90m(0.933615ms)[39m[39m
[32m✔ fails closed when production or non-production options are missing [90m(10.965ms)[39m[39m
[32m✔ rejects a non-production project mismatch [90m(4.430846ms)[39m[39m
[32m✔ rejects a non-production app ID mismatch and production app ID reuse [90m(1.284615ms)[39m[39m
[32m✔ rejects a missing native registration and an incorrect iOS bundle identifier [90m(1.259769ms)[39m[39m
[32m✔ rejects production and non-production aliases that resolve to the same project [90m(0.661923ms)[39m[39m
[32m✔ rejects mismatched production Android/iOS app identities [90m(1.102077ms)[39m[39m
[32m✔ rejects missing production native registrations [90m(0.94577ms)[39m[39m
[32m✔ fails closed when expected production native identities are omitted [90m(0.673461ms)[39m[39m
[32m✔ calendar month arithmetic clamps month-end and preserves UTC time [90m(9.052231ms)[39m[39m
[32m✔ biometric verification expires after exactly 30 days while email renews after three calendar months [90m(0.871384ms)[39m[39m
[32m✔ invalid clocks and month offsets are rejected [90m(1.195616ms)[39m[39m
[32m✔ reconciles a complete signed ledger with continuous balance snapshots [90m(5.302385ms)[39m[39m
[32m✔ reports historical ledgers without balance snapshots as incomplete, not verified [90m(1.536616ms)[39m[39m
[32m✔ does not compare balance snapshots across legacy rows with unknown deltas [90m(1.67077ms)[39m[39m
[32m✔ detects balance arithmetic, continuity and current-balance mismatches [90m(2.715769ms)[39m[39m
[32m✔ rejects unsafe current balances and invalid ledger amounts [90m(2.007923ms)[39m[39m
[31m✖ real gif processor emits a bounded, provenance-bound derivative [90m(56.049847ms)[39m[39m
[31m✖ real audio processor emits a bounded, provenance-bound derivative [90m(22.321616ms)[39m[39m
[31m✖ real video processor emits a bounded, provenance-bound derivative [90m(17.499693ms)[39m[39m
[31m✖ real document processor emits a bounded, provenance-bound derivative [90m(125.586077ms)[39m[39m
[31m✖ real audio processor accepts a recording at the exact 60-second ceiling for chat [90m(28.935923ms)[39m[39m
[31m✖ real audio processor rejects recordings beyond 60 seconds for chat [90m(14.030539ms)[39m[39m
[31m✖ real audio processor accepts a recording at the exact 60-second ceiling for room [90m(13.658462ms)[39m[39m
[31m✖ real audio processor rejects recordings beyond 60 seconds for room [90m(14.337461ms)[39m[39m
[31m✖ static sticker inspection accepts only bounded PNG and WebP assets [90m(11.60823ms)[39m[39m
[31m✖ animated sticker inspection rejects GIFs exceeding five seconds [90m(13.882384ms)[39m[39m
[31m✖ sticker inspection derives actual GIF metadata and sanitized animation stays within the sticker ceiling [90m(13.636846ms)[39m[39m
[32m✔ media processors enforce bounded complexity, duration, page and output budgets [90m(8.943615ms)[39m[39m
[32m✔ derivative object paths are canonical and cannot escape the owner's media namespace [90m(1.573539ms)[39m[39m
[32m✔ biometric video duration is inclusive from three to five seconds [90m(0.615385ms)[39m[39m
[32m✔ scanner API secret comparison is constant-time and rejects weak/missing values [90m(6.262385ms)[39m[39m
[32m✔ scan request accepts only exact quarantine path, UUID, generation and Google Storage HTTPS URL [90m(9.523385ms)[39m[39m
[32m✔ safe derivative reuse is bound to source hash, generation, provider and processing version [90m(0.840692ms)[39m[39m
[32m✔ scanner telemetry never emits signed URLs, tokens or temporary file paths [90m(7.951308ms)[39m[39m
[32m✔ ClamAV signature freshness fails closed for missing, stale and future timestamps [90m(1.767154ms)[39m[39m
[32m✔ ClamAV engine and signature database versions are parsed from the active scanner [90m(2.797616ms)[39m[39m
[32m✔ scanner accepts biometric audio and video only under the biometric purpose [90m(2.322769ms)[39m[39m
[32m✔ ClamAV response parsers require a known engine, signature database and explicit verdict [90m(11.316538ms)[39m[39m
[32m✔ scanner refuses stale or implausibly future signature databases [90m(1.500923ms)[39m[39m
[32m✔ scanner requires HTTPS callback URL and strong secrets [90m(1.386462ms)[39m[39m
[32m✔ clean verdict is hashed, HMAC-signed and posted to the configured callback [90m(154.233538ms)[39m[39m
[32m✔ malicious verdict is forwarded, while missing auth and altered bytes are rejected [90m(60.29623ms)[39m[39m
[32m✔ scanner rejects payloads over the configured transport limit [90m(19.851692ms)[39m[39m
[32m✔ scanner stays fail-closed when the callback endpoint is unavailable [90m(17.647ms)[39m[39m
[32m✔ ClamAV INSTREAM frames use bounded 4-byte big-endian lengths and a zero terminator [90m(3.72423ms)[39m[39m
[34mℹ tests 667[39m
[34mℹ suites 0[39m
[34mℹ pass 500[39m
[34mℹ fail 166[39m
[34mℹ cancelled 0[39m
[34mℹ skipped 1[39m
[34mℹ todo 0[39m
[34mℹ duration_ms 45893.944311[39m

[31m✖ failing tests:[39m

test at functions/scripts/test-emulator-backup-restore.cjs:1:1
[31m✖ functions/scripts/test-emulator-backup-restore.cjs [90m(12279.191078ms)[39m[39m
  'test failed'

test at functions/scripts/test-live-media-scanner-e2e.cjs:1:1
[31m✖ functions/scripts/test-live-media-scanner-e2e.cjs [90m(2063.954846ms)[39m[39m
  'test failed'

test at functions/scripts/test-retention-storage.cjs:1:1
[31m✖ functions/scripts/test-retention-storage.cjs [90m(902.93477ms)[39m[39m
  'test failed'

test at functions/scripts/test-signed-urls-http.cjs:1:1
[31m✖ functions/scripts/test-signed-urls-http.cjs [90m(856.359923ms)[39m[39m
  'test failed'

test at functions/test/integration/biometric-verification.integration.test.js:1:1
[31m✖ functions/test/integration/biometric-verification.integration.test.js [90m(3471.786462ms)[39m[39m
  'test failed'

test at functions/test/integration/call-economy-gifts.integration.test.js:25:1
[31m✖ super-owner manages versioned test-only call rates while collection stays disabled [90m(15.451692ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/call-economy-gifts.integration.test.js:26:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/call-economy-gifts.integration.test.js:66:1
[31m✖ member gift history returns only sent or received completed gifts and rejects other members [90m(1.715615ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/call-economy-gifts.integration.test.js:67:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/call-signaling.integration.test.js:46:1
[31m✖ direct call lifecycle enforces membership, callee acceptance, sequenced signaling and termination [90m(6462.285847ms)[39m[39m
  Error: Unable to detect a Project Id in the current environment. 
  To learn more about authentication and Google APIs, visit: 
  https://cloud.google.com/docs/authentication/getting-started
      at GoogleAuth.findAndCacheProjectId (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:170:19)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Firestore.initializeIfNeeded (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1201:35)
      at async TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/call-signaling.integration.test.js:21:29)
      at async TestHook.run (node:internal/test_runner/test:1313:7)
  Caused by: Error
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1040:27
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at Firestore.getAll (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1031:32)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:182:36
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:307:18
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30

test at functions/test/integration/call-signaling.integration.test.js:141:1
[31m✖ room call signaling is peer-targeted and one member leaving does not end the room call [90m(3.686385ms)[39m[39m
  Error: Unable to detect a Project Id in the current environment. 
  To learn more about authentication and Google APIs, visit: 
  https://cloud.google.com/docs/authentication/getting-started
      at GoogleAuth.findAndCacheProjectId (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:170:19)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Firestore.initializeIfNeeded (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1201:35)
      at async TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/call-signaling.integration.test.js:21:29)
      at async TestHook.run (node:internal/test_runner/test:1313:7)
  Caused by: Error
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1040:27
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at Firestore.getAll (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1031:32)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:182:36
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:307:18
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30

test at functions/test/integration/call-signaling.integration.test.js:233:1
[31m✖ group room calls fail closed for public rooms and missing or expired rentals [90m(1.052ms)[39m[39m
  Error: Unable to detect a Project Id in the current environment. 
  To learn more about authentication and Google APIs, visit: 
  https://cloud.google.com/docs/authentication/getting-started
      at GoogleAuth.findAndCacheProjectId (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:170:19)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Firestore.initializeIfNeeded (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1201:35)
      at async TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/call-signaling.integration.test.js:21:29)
      at async TestHook.run (node:internal/test_runner/test:1313:7)
  Caused by: Error
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1040:27
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at Firestore.getAll (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1031:32)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:182:36
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:307:18
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30

test at functions/test/integration/call-signaling.integration.test.js:306:1
[31m✖ expired ringing calls never expose stored signaling or ICE configuration [90m(3.365308ms)[39m[39m
  Error: Unable to detect a Project Id in the current environment. 
  To learn more about authentication and Google APIs, visit: 
  https://cloud.google.com/docs/authentication/getting-started
      at GoogleAuth.findAndCacheProjectId (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:170:19)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Firestore.initializeIfNeeded (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1201:35)
      at async TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/call-signaling.integration.test.js:21:29)
      at async TestHook.run (node:internal/test_runner/test:1313:7)
  Caused by: Error
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1040:27
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at Firestore.getAll (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1031:32)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:182:36
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:307:18
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30

test at functions/test/integration/call-signaling.integration.test.js:355:1
[31m✖ server enforces rolling audio and video attempt quotas without charging retries [90m(1.007307ms)[39m[39m
  Error: Unable to detect a Project Id in the current environment. 
  To learn more about authentication and Google APIs, visit: 
  https://cloud.google.com/docs/authentication/getting-started
      at GoogleAuth.findAndCacheProjectId (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:170:19)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Firestore.initializeIfNeeded (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1201:35)
      at async TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/call-signaling.integration.test.js:21:29)
      at async TestHook.run (node:internal/test_runner/test:1313:7)
  Caused by: Error
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1040:27
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at Firestore.getAll (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1031:32)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:182:36
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:307:18
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30

test at functions/test/integration/call-signaling.integration.test.js:439:1
[31m✖ server starts a non-resettable five-minute call ceiling only after both endpoints report connected [90m(1.033231ms)[39m[39m
  Error: Unable to detect a Project Id in the current environment. 
  To learn more about authentication and Google APIs, visit: 
  https://cloud.google.com/docs/authentication/getting-started
      at GoogleAuth.findAndCacheProjectId (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:170:19)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Firestore.initializeIfNeeded (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1201:35)
      at async TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/call-signaling.integration.test.js:21:29)
      at async TestHook.run (node:internal/test_runner/test:1313:7)
  Caused by: Error
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1040:27
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at Firestore.getAll (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1031:32)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:182:36
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:307:18
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30

test at functions/test/integration/call-signaling.integration.test.js:496:1
[31m✖ group audio follows room capacity and group video is capped at four total participants [90m(0.886846ms)[39m[39m
  Error: Unable to detect a Project Id in the current environment. 
  To learn more about authentication and Google APIs, visit: 
  https://cloud.google.com/docs/authentication/getting-started
      at GoogleAuth.findAndCacheProjectId (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:170:19)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Firestore.initializeIfNeeded (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1201:35)
      at async TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/call-signaling.integration.test.js:21:29)
      at async TestHook.run (node:internal/test_runner/test:1313:7)
  Caused by: Error
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1040:27
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at Firestore.getAll (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1031:32)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:182:36
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:307:18
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30

test at functions/test/integration/call-signaling.integration.test.js:579:1
[31m✖ room-call join admission requires creator approval and version-bound consent from both parties [90m(0.93723ms)[39m[39m
  Error: Unable to detect a Project Id in the current environment. 
  To learn more about authentication and Google APIs, visit: 
  https://cloud.google.com/docs/authentication/getting-started
      at GoogleAuth.findAndCacheProjectId (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:170:19)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Firestore.initializeIfNeeded (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1201:35)
      at async TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/call-signaling.integration.test.js:21:29)
      at async TestHook.run (node:internal/test_runner/test:1313:7)
  Caused by: Error
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1040:27
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at Firestore.getAll (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1031:32)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:182:36
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:307:18
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30

test at functions/test/integration/call-signaling.integration.test.js:24:6
[31m✖ /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/call-signaling.integration.test.js [90m(15.33423ms)[39m[39m
  Error: Unable to detect a Project Id in the current environment. 
  To learn more about authentication and Google APIs, visit: 
  https://cloud.google.com/docs/authentication/getting-started
      at GoogleAuth.findAndCacheProjectId (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:170:19)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Firestore.initializeIfNeeded (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1201:35)
      at async TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/call-signaling.integration.test.js:21:29)
      at async TestHook.run (node:internal/test_runner/test:1313:7)
  Caused by: Error
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1040:27
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at Firestore.getAll (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/index.js:1031:32)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:182:36
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:307:18
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30

test at functions/test/integration/capacity-media-management.integration.test.js:25:1
[31m✖ owner capacity management is observe-only, versioned and fail-closed [90m(14.344616ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/capacity-media-management.integration.test.js:26:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/capacity-media-management.integration.test.js:66:1
[31m✖ owner capacity endpoint reads finalized upload counters and keeps unconnected dimensions unknown [90m(2.175076ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/capacity-media-management.integration.test.js:67:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/capacity-media-management.integration.test.js:91:1
[31m✖ authenticated foreground heartbeats feed the owner active-member measurement with server timestamps and replay throttling [90m(2.19323ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/capacity-media-management.integration.test.js:92:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/capacity-media-management.integration.test.js:126:1
[31m✖ anonymous users cannot inflate the active-member capacity meter [90m(0.872538ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/capacity-media-management.integration.test.js:127:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/chat-retention.integration.test.js:17:1
[31m✖ mode-aware sweep deletes normal text at seven days, important text at thirty days, and preserves temporary messages pending full-chat expiry [90m(14.677539ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/chat-retention.integration.test.js:18:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/chat-retention.integration.test.js:113:1
[31m✖ five-minute chat-room media scope never touches independent media purposes [90m(1.221769ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/chat-retention.integration.test.js:114:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/chat-retention.integration.test.js:158:1
[31m✖ legacy chat media without an expiry uses server send time rather than old upload creation time [90m(1.075615ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/chat-retention.integration.test.js:159:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/chat-retention.integration.test.js:179:1
[31m✖ seven-day profile gallery retention removes original and preview objects but honors a legal hold [90m(1.633231ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/chat-retention.integration.test.js:180:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/chat-retention.integration.test.js:290:1
[31m✖ expired story documents are removed from the feed while active stories remain [90m(1286.53777ms)[39m[39m
  Error: Could not load the default credentials. Browse to https://cloud.google.com/docs/authentication/getting-started for more information.
      at GoogleAuth.getApplicationDefaultAsync (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:287:15)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async GoogleAuth._GoogleAuth_determineClient (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:834:32)
      at async GoogleAuth.getClient (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:698:20)
      at async GrpcClient._getCredentials (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/grpc.js:145:24)
      at async GrpcClient.createStub (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/grpc.js:318:23)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      ... collapsed 11 duplicate lines matching above lines ...

test at functions/test/integration/chat-retention.integration.test.js:316:1
[31m✖ manual message-media deletion pending state is retried and reconciled [90m(2.466154ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/chat-retention.integration.test.js:317:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/chat-retention.integration.test.js:382:1
[31m✖ sticker media stays outside the five-minute sweep and is deleted by the isolated hourly lifecycle [90m(1.689154ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/chat-retention.integration.test.js:383:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/chat-retention.integration.test.js:482:1
[31m✖ temporary direct chat is fully deleted four hours after its first message regardless of later messages [90m(1.687ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/chat-retention.integration.test.js:483:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/chat-retention.integration.test.js:579:1
[31m✖ temporary chat legal hold prevents full conversation deletion [90m(1.603693ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/chat-retention.integration.test.js:580:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/chat-retention.integration.test.js:603:1
[31m✖ media expiry tombstones delivery and hides the linked message before Storage destruction [90m(1.815308ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/chat-retention.integration.test.js:604:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/coin-package-gifts.integration.test.js:28:1
[31m✖ fixed coin-package gifting verifies recipient, freezes terms and atomically credits recipient with replay integrity [90m(19.460539ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Auth emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/coin-package-gifts.integration.test.js:29:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/direct-message-deletion.integration.test.js:32:1
[31m✖ member block and unblock are server-authorized, idempotent state updates [90m(21.800231ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/direct-message-deletion.integration.test.js:33:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/direct-message-deletion.integration.test.js:82:1
[31m✖ member inbox is recent, unread-aware, and hides conversations when either side blocks [90m(1.442153ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/direct-message-deletion.integration.test.js:83:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/direct-message-deletion.integration.test.js:180:1
[31m✖ direct text is protected from manual deletion by either participant [90m(1.104385ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/direct-message-deletion.integration.test.js:181:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/direct-message-deletion.integration.test.js:204:1
[31m✖ direct text cannot be deleted for everyone and notifications remain intact [90m(1.321539ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/direct-message-deletion.integration.test.js:205:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/direct-message-deletion.integration.test.js:229:1
[31m✖ direct delete-for-everyone denies peer and refuses media records without deleting them [90m(2.909539ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/direct-message-deletion.integration.test.js:230:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/direct-message-deletion.integration.test.js:259:1
[31m✖ room text is protected from manual deletion by sender and recipient [90m(2.851462ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/direct-message-deletion.integration.test.js:260:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/direct-message-deletion.integration.test.js:288:1
[31m✖ room delete-for-everyone refuses media records rather than orphaning Storage objects [90m(2.838846ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/direct-message-deletion.integration.test.js:289:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/direct-message-deletion.integration.test.js:318:1
[31m✖ direct and room delete-for-everyone erase original and sanitized media generations [90m(2.567769ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/direct-message-deletion.integration.test.js:319:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/direct-message-deletion.integration.test.js:441:1
[31m✖ a legal hold hides the message while preventing media erasure; retry after release completes deletion [90m(1.640385ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/direct-message-deletion.integration.test.js:442:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/direct-message-deletion.integration.test.js:525:1
[31m✖ delete-for-everyone erases video, audio and document assets in one message [90m(2.071615ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/direct-message-deletion.integration.test.js:526:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/direct-message-deletion.integration.test.js:594:1
[31m✖ delete-for-me hides media only for the requester and preserves the shared cloud object [90m(5.233461ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/direct-message-deletion.integration.test.js:595:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/direct-message-deletion.integration.test.js:722:1
[31m✖ manual deletion re-sweeps canonical Storage paths after a retention tombstone [90m(1.12423ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/direct-message-deletion.integration.test.js:723:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/direct-message-deletion.integration.test.js:761:1
[31m✖ direct-message incremental cursors handle timestamp ties and deletion reconciliation [90m(1.327ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/direct-message-deletion.integration.test.js:762:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/direct-message-deletion.integration.test.js:855:1
[31m✖ expired temporary chats are hidden and reject new messages before the scheduled purge [90m(1.151923ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/direct-message-deletion.integration.test.js:856:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/email-verification-renewal.integration.test.js:19:1
[31m✖ fresh email link renewal credits 500 coins once and starts the next three-calendar-month cycle [90m(13.756308ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/email-verification-renewal.integration.test.js:20:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/engagement-rewards.integration.test.js:45:1
[31m✖ attendance rewards are server-policy gated, UTC-period idempotent and ledger-atomic [90m(16.535384ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/engagement-rewards.integration.test.js:46:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/engagement-rewards.integration.test.js:99:1
[31m✖ timed advertisements require foreground heartbeat duration and pay once [90m(1.548692ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/engagement-rewards.integration.test.js:100:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/engagement-rewards.integration.test.js:215:1
[31m✖ campaigns can bind only approved owner-uploaded advertisement media [90m(1.223385ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/engagement-rewards.integration.test.js:216:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/engagement-rewards.integration.test.js:278:1
[31m✖ timed-ad reward is withheld if its approved creative is revoked before completion [90m(1.332ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/engagement-rewards.integration.test.js:279:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/engagement-rewards.integration.test.js:349:1
[31m✖ abandoned expired ad sessions release their reserved campaign budget [90m(1.702077ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/engagement-rewards.integration.test.js:350:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/engagement-rewards.integration.test.js:425:1
[31m✖ concurrent members cannot reserve the same final ad reward budget [90m(2.995077ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/engagement-rewards.integration.test.js:426:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/engagement-rewards.integration.test.js:479:1
[31m✖ distinct member/campaign pairs with colliding legacy IDs keep independent reward limits [90m(3.721538ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/engagement-rewards.integration.test.js:480:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/engagement-rewards.integration.test.js:509:1
[31m✖ active reward-ad discovery endpoints filter expired campaigns before applying their result limits [90m(3.098769ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/engagement-rewards.integration.test.js:510:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/engagement-rewards.integration.test.js:552:1
[31m✖ standard ads are geographically filtered and featured inventory is rejected from the timed-ad pipeline [90m(1.493846ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/engagement-rewards.integration.test.js:553:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/featured-ad-finance.integration.test.js:21:1
[31m✖ advertiser financial events are owner-only, immutable, multi-receipt and idempotent [90m(16.562385ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/featured-ad-finance.integration.test.js:22:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/featured-ad-reward-policy.integration.test.js:20:1
[31m✖ featured-ad reward policy is owner-only, versioned, audited and rejects stale or invalid updates [90m(10.973231ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/featured-ad-reward-policy.integration.test.js:21:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/featured-ad-reward-settlement.integration.test.js:11:1
[31m✖ featured-ad reward completion atomically commits one claim, wallet ledger, daily counter and campaign spend [90m(13.032077ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/featured-ad-reward-settlement.integration.test.js:12:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/featured-ad-reward-settlement.integration.test.js:92:1
[31m✖ featured-ad reward completion rejects a ledger without a matching claim receipt or completed session [90m(2.767154ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/featured-ad-reward-settlement.integration.test.js:93:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/guest-privacy.integration.test.js:25:1
[31m✖ anonymous guests must acknowledge as guests and cannot use member acknowledgement [90m(9.259154ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/guest-privacy.integration.test.js:26:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/guest-privacy.integration.test.js:46:1
[31m✖ password-authenticated members must acknowledge as members [90m(1.066154ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/guest-privacy.integration.test.js:47:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/guest-session.integration.test.js:19:1
[31m✖ guest onboarding stores no age and grants only active all-ages public-room text access [90m(18.513231ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/guest-session.integration.test.js:20:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/guest-session.integration.test.js:343:1
[31m✖ ending a guest session removes memberships across multiple query pages [90m(2.709ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/guest-session.integration.test.js:344:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/guest-session.integration.test.js:384:1
[31m✖ scheduled cleanup retries a pending guest session and finalizes it only after removing memberships [90m(1.211923ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/guest-session.integration.test.js:385:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/media-callables.integration.test.js:116:1
[31m✖ members cannot create PDF chat or room upload intents [90m(6036.593539ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:359:73)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeServerStreamRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:342:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/streamingCalls/streamingApiCaller.js:38:28
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at Object.request (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/streamingCalls/streaming.js:234:40)
      at makeRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/retry-request/index.js:159:28)
      at retryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/retry-request/index.js:119:5)
      at StreamProxy.setStream (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/streamingCalls/streaming.js:225:37)
      at StreamingApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/streamingCalls/streamingApiCaller.js:54:16)
  Caused by: Error
      at QueryUtil._getResponse (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/query-util.js:44:23)
      at Query._getResponse (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/query.js:784:32)
      at Query._get (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/query.js:777:35)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/query.js:745:43
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28) {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} }
  }

test at functions/test/integration/media-callables.integration.test.js:131:1
[31m✖ only a fresh MFA-authenticated platform owner may create PDF chat and room upload intents [90m(419.663385ms)[39m[39m
  Error: Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.
      at Storage.bucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-admin/lib/storage/storage.js:106:15)
      at mediaBucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/lib/media.js:38:110)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/lib/media.js:1261:42
      at Function.run (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-functions/lib/common/onInit.js:33:16)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:134:50)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12) {
    errorInfo: { code: 'storage/invalid-argument', message: 'Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.' }
  }

test at functions/test/integration/media-callables.integration.test.js:158:1
[31m✖ owner media privileges require the owner claim UID to match the authenticated UID [90m(1360.861923ms)[39m[39m
  AssertionError [ERR_ASSERTION]: The validation function is expected to return "true". Received false
  
  Caught error:
  
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at runNextTicks (node:internal/process/task_queues:65:5)
      at process.processImmediate (node:internal/timers:472:9)
      at async TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:168:3)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
        at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
        at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
        at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
        at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
        at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
    for call at
        at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
        at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
        at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
        at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
        at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
        at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
    Caused by: Error
        at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
        at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
        at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
        at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
        at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
        at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
        at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:273:18
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30,
    operator: 'rejects',
    diff: 'simple'
  }

test at functions/test/integration/media-callables.integration.test.js:176:1
[31m✖ owner media listing succeeds and writes a success audit event [90m(1546.761461ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:359:73)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeServerStreamRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:342:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/streamingCalls/streamingApiCaller.js:38:28
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at Object.request (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/streamingCalls/streaming.js:234:40)
      at makeRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/retry-request/index.js:159:28)
      at retryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/retry-request/index.js:119:5)
      at StreamProxy.setStream (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/streamingCalls/streaming.js:225:37)
      at StreamingApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/streamingCalls/streamingApiCaller.js:54:16)
  Caused by: Error
      at QueryUtil._getResponse (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/query-util.js:44:23)
      at Query._getResponse (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/query.js:784:32)
      at Query._get (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/query.js:777:35)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/query.js:745:43
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28) {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} }
  }

test at functions/test/integration/media-callables.integration.test.js:200:3
[31m✖ ordinary member is denied and the denial is audited [90m(964.525539ms)[39m[39m
  AssertionError [ERR_ASSERTION]: The validation function is expected to return "true". Received false
  
  Caught error:
  
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at runNextTicks (node:internal/process/task_queues:65:5)
      at process.processImmediate (node:internal/timers:472:9)
      at async TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:202:5)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
        at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
        at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
        at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
        at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
        at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
    for call at
        at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
        at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
        at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
        at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
        at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
        at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
    Caused by: Error
        at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
        at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
        at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
        at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
        at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
        at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
        at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:273:18
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30,
    operator: 'rejects',
    diff: 'simple'
  }

test at functions/test/integration/media-callables.integration.test.js:200:3
[31m✖ anonymous guest is denied and the denial is audited [90m(685.532693ms)[39m[39m
  AssertionError [ERR_ASSERTION]: The validation function is expected to return "true". Received false
  
  Caught error:
  
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at runNextTicks (node:internal/process/task_queues:65:5)
      at process.processImmediate (node:internal/timers:472:9)
      at async TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:202:5)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
        at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
        at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
        at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
        at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
        at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
    for call at
        at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
        at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
        at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
        at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
        at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
        at runNextTicks (node:internal/process/task_queues:65:5)
    Caused by: Error
        at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
        at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
        at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
        at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
        at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
        at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
        at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:273:18
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30,
    operator: 'rejects',
    diff: 'simple'
  }

test at functions/test/integration/media-callables.integration.test.js:200:3
[31m✖ owner with stale MFA is denied and the denial is audited [90m(666.351077ms)[39m[39m
  AssertionError [ERR_ASSERTION]: The validation function is expected to return "true". Received false
  
  Caught error:
  
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at runNextTicks (node:internal/process/task_queues:65:5)
      at process.processImmediate (node:internal/timers:472:9)
      at async TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:202:5)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
        at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
        at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
        at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
        at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
        at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
    for call at
        at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
        at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
        at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
        at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
        at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
        at runNextTicks (node:internal/process/task_queues:65:5)
    Caused by: Error
        at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
        at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
        at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
        at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
        at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
        at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
        at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:273:18
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30,
    operator: 'rejects',
    diff: 'simple'
  }

test at functions/test/integration/media-callables.integration.test.js:214:1
[31m✖ owner invalid filters are rejected and audited [90m(727.258231ms)[39m[39m
  AssertionError [ERR_ASSERTION]: The validation function is expected to return "true". Received false
  
  Caught error:
  
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at runNextTicks (node:internal/process/task_queues:65:5)
      at process.processImmediate (node:internal/timers:472:9)
      at async TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:216:3)
      at async Test.run (node:internal/test_runner/test:1313:7)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
        at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
        at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
        at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
        at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
        at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
    for call at
        at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
        at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
        at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
        at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
        at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
        at runNextTicks (node:internal/process/task_queues:65:5)
    Caused by: Error
        at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
        at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
        at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
        at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
        at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
        at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
        at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:273:18
        at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30,
    operator: 'rejects',
    diff: 'simple'
  }

test at functions/test/integration/media-callables.integration.test.js:227:1
[31m✖ finalize callable accepts a matching quarantined PNG and audits the result [90m(827.791693ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:258:1
[31m✖ story upload requires and preserves its explicit expiry as the retention deadline [90m(3.193769ms)[39m[39m
  Error: Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.
      at Storage.bucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-admin/lib/storage/storage.js:106:15)
      at mediaBucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/lib/media.js:38:110)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/lib/media.js:1261:42
      at Function.run (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-functions/lib/common/onInit.js:33:16)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:261:48)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12) {
    errorInfo: { code: 'storage/invalid-argument', message: 'Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.' }
  }

test at functions/test/integration/media-callables.integration.test.js:294:1
[31m✖ custom avatar and cover uploads receive a 30-day expiry after validation [90m(1.708692ms)[39m[39m
  Error: Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.
      at Storage.bucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-admin/lib/storage/storage.js:106:15)
      at mediaBucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/lib/media.js:38:110)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/lib/media.js:1261:42
      at Function.run (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-functions/lib/common/onInit.js:33:16)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:296:48)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12) {
    errorInfo: { code: 'storage/invalid-argument', message: 'Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.' }
  }

test at functions/test/integration/media-callables.integration.test.js:324:1
[31m✖ finalize callable rejects and deletes a file whose bytes contradict its declared type [90m(617.991077ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:273:18
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:353:1
[31m✖ upload intent reserves per-user quota atomically and audits the capability issuance [90m(2.470769ms)[39m[39m
  Error: Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.
      at Storage.bucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-admin/lib/storage/storage.js:106:15)
      at mediaBucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/lib/media.js:38:110)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/lib/media.js:1261:42
      at Function.run (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-functions/lib/common/onInit.js:33:16)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:355:48)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12) {
    errorInfo: { code: 'storage/invalid-argument', message: 'Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.' }
  }

test at functions/test/integration/media-callables.integration.test.js:374:1
[31m✖ upload intent rejects a user who has exhausted the concurrent upload quota [90m(1155.280924ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:390:1
[31m✖ signed upload intent binds exact byte range and create-only precondition; emulator finalization succeeds [90m(2.665307ms)[39m[39m
  Error: Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.
      at Storage.bucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-admin/lib/storage/storage.js:106:15)
      at mediaBucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/lib/media.js:38:110)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/lib/media.js:1261:42
      at Function.run (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-functions/lib/common/onInit.js:33:16)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:393:48)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12) {
    errorInfo: { code: 'storage/invalid-argument', message: 'Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.' }
  }

test at functions/test/integration/media-callables.integration.test.js:453:1
[31m✖ owner receives only a hash-verified WebP derivative and never a Storage URL [90m(1.320307ms)[39m[39m
  Error: Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.
      at Storage.bucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-admin/lib/storage/storage.js:106:15)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:460:36)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at runNextTicks (node:internal/process/task_queues:65:5)
      at process.processImmediate (node:internal/timers:472:9)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    errorInfo: { code: 'storage/invalid-argument', message: 'Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.' }
  }

test at functions/test/integration/media-callables.integration.test.js:498:1
[31m✖ safe preview rejects stale generations and never falls back to original quarantine bytes [90m(1.435384ms)[39m[39m
  Error: Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.
      at Storage.bucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-admin/lib/storage/storage.js:106:15)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:503:29)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at runNextTicks (node:internal/process/task_queues:65:5)
      at process.processImmediate (node:internal/timers:472:9)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    errorInfo: { code: 'storage/invalid-argument', message: 'Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.' }
  }

test at functions/test/integration/media-callables.integration.test.js:527:1
[31m✖ scheduled cleanup deletes abandoned quarantine objects and releases active quota [90m(1205.52677ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:567:1
[31m✖ missing-object cleanup retains quota until a delayed recheck confirms no late upload [90m(1815.725154ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:607:1
[31m✖ signed upload transport rejects bytes larger than the exact quota reservation [90m(2.295307ms)[39m[39m
  Error: Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.
      at Storage.bucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-admin/lib/storage/storage.js:106:15)
      at mediaBucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/lib/media.js:38:110)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/lib/media.js:1261:42
      at Function.run (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-functions/lib/common/onInit.js:33:16)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:610:48)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12) {
    errorInfo: { code: 'storage/invalid-argument', message: 'Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.' }
  }

test at functions/test/integration/media-callables.integration.test.js:627:1
[31m✖ stories publish only after malware approval and active public stories appear in feed [90m(865.556847ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:668:1
[31m✖ story publication rejects media that remains quarantined pending malware scan [90m(1627.885538ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:770:3
[31m✖ safe gif attachment links and delivers only after its dedicated processor [90m(1287.893539ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:770:3
[31m✖ safe audio attachment links and delivers only after its dedicated processor [90m(910.967462ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:770:3
[31m✖ safe video attachment links and delivers only after its dedicated processor [90m(981.578461ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:770:3
[31m✖ safe document attachment links and delivers only after its dedicated processor [90m(888.267077ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:801:1
[31m✖ Media Saver is receiver-usable, rechecks entitlement per save, and does not extend retention [90m(1075.820539ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:868:1
[31m✖ safe image can be linked to a direct message and delivered only to its participant [90m(1140.368615ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:975:1
[31m✖ safe image can be linked to a room message; non-members cannot retrieve it [90m(494.539384ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:1036:1
[31m✖ an image attachment cannot be linked twice or use a forged owner role [90m(596.476539ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:1064:1
[31m✖ expired chat media retention blocks issuing a fresh signed delivery URL [90m(457.520924ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:1098:1
[31m✖ active legal hold blocks permanent media deletion [90m(4.399385ms)[39m[39m
  Error: Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.
      at Storage.bucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-admin/lib/storage/storage.js:106:15)
      at createReadyChatImage (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:696:22)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:1100:25)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at runNextTicks (node:internal/process/task_queues:65:5)
      at process.processImmediate (node:internal/timers:472:9) {
    errorInfo: { code: 'storage/invalid-argument', message: 'Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.' }
  }

test at functions/test/integration/media-callables.integration.test.js:1127:1
[31m✖ malicious scanner callback rejects the asset, audits the verdict and deletes only the pinned quarantine generation [90m(2.800539ms)[39m[39m
  Error: Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.
      at Storage.bucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-admin/lib/storage/storage.js:106:15)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:1132:35)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at runNextTicks (node:internal/process/task_queues:65:5)
      at process.processImmediate (node:internal/timers:472:9)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    errorInfo: { code: 'storage/invalid-argument', message: 'Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.' }
  }

test at functions/test/integration/media-callables.integration.test.js:1225:1
[31m✖ scanner error callback returns retryable 503 without changing quarantined asset [90m(766.173923ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:1282:1
[31m✖ media legal-hold placement and permanent deletion serialize safely under a concurrent race [90m(1.806154ms)[39m[39m
  Error: Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.
      at Storage.bucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-admin/lib/storage/storage.js:106:15)
      at createReadyChatImage (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:696:22)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:1284:25)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at runNextTicks (node:internal/process/task_queues:65:5)
      at process.processImmediate (node:internal/timers:472:9) {
    errorInfo: { code: 'storage/invalid-argument', message: 'Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.' }
  }

test at functions/test/integration/media-callables.integration.test.js:1346:1
[31m✖ manual-deletion tombstone retry sweeps a late safe derivative by exact object name [90m(0.881923ms)[39m[39m
  Error: Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.
      at Storage.bucket (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/firebase-admin/lib/storage/storage.js:106:15)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-callables.integration.test.js:1351:39)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at runNextTicks (node:internal/process/task_queues:65:5)
      at process.processImmediate (node:internal/timers:472:9)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    errorInfo: { code: 'storage/invalid-argument', message: 'Bucket name not specified or invalid. Specify a valid bucket name via the storageBucket option when initializing the app, or specify the bucket name explicitly when calling the getBucket() method.' }
  }

test at functions/test/integration/media-callables.integration.test.js:1386:1
[31m✖ room message reads fail closed when the member account is suspended despite retained membership [90m(913.181154ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-callables.integration.test.js:1425:1
[31m✖ biometric upload intents bind one audio and one video asset to an open member request [90m(1193.269461ms)[39m[39m
  Error: 16 UNAUTHENTICATED: Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.
      at callErrorFromStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/call.js:32:19)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:193:76)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:367:141)
      at Object.onReceiveStatus (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client-interceptors.js:327:181)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/resolving-call.js:155:78
      at process.processTicksAndRejections (node:internal/process/task_queues:85:11)
  for call at
      at ServiceClientImpl.makeUnaryRequest (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/client.js:161:32)
      at ServiceClientImpl.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/@grpc/grpc-js/build/src/make-client.js:105:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/v1/firestore_client.js:242:33
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/timeout.js:44:16
      at repeat (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:82:25)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/retries.js:125:13
      at OngoingCallPromise.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/call.js:67:27)
      at NormalApiCaller.call (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/normalCalls/normalApiCaller.js:34:19)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/createApiCall.js:112:30
      at runNextTicks (node:internal/process/task_queues:65:5)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30 {
    code: 16,
    details: 'Request had invalid authentication credentials. Expected OAuth 2 access token, login cookie or other valid authentication credential. See https://developers.google.com/identity/sign-in/web/devconsole-project.',
    metadata: { internalRepr: Map(2) { 'www-authenticate' => [Array], 'x-debug-tracking-id' => [Array] }, options: {} },
    note: 'Exception occurred in retry method that was not classified as transient'
  }

test at functions/test/integration/media-legal-hold.integration.test.js:28:1
[31m✖ owner legal hold suspends exact chat-media expiry and release restores the original deadline [90m(18.373923ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-legal-hold.integration.test.js:29:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/media-legal-hold.integration.test.js:111:1
[31m✖ active legal hold protects every typed derivative; release deletes them and late replay is reconciled [90m(1.374154ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/media-legal-hold.integration.test.js:112:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/member-profile-media.integration.test.js:25:1
[31m✖ member selects a clean custom avatar; old asset receives a bounded superseded deadline [90m(11.667077ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/member-profile-media.integration.test.js:26:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/member-profile-media.integration.test.js:77:1
[31m✖ expired current avatar falls back to Mawda default before exact media deletion [90m(2.966538ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/member-profile-media.integration.test.js:78:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/member-profile-media.integration.test.js:126:1
[31m✖ member can reset a selected avatar to the default while superseding the old asset safely [90m(1241.020615ms)[39m[39m
  Error: Could not load the default credentials. Browse to https://cloud.google.com/docs/authentication/getting-started for more information.
      at GoogleAuth.getApplicationDefaultAsync (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:287:15)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async GoogleAuth._GoogleAuth_determineClient (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:834:32)
      at async GoogleAuth.getClient (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:698:20)
      at async GrpcClient._getCredentials (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/grpc.js:145:24)
      at async GrpcClient.createStub (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/grpc.js:318:23)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      ... collapsed 11 duplicate lines matching above lines ...

test at functions/test/integration/member-profile-media.integration.test.js:161:1
[31m✖ profile media URL callable returns default for an unset slot and denies private profiles to others [90m(6.6ms)[39m[39m
  Error: Could not load the default credentials. Browse to https://cloud.google.com/docs/authentication/getting-started for more information.
      at GoogleAuth.getApplicationDefaultAsync (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:287:15)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async GoogleAuth._GoogleAuth_determineClient (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:834:32)
      at async GoogleAuth.getClient (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:698:20)
      at async GrpcClient._getCredentials (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/grpc.js:145:24)
      at async GrpcClient.createStub (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/grpc.js:318:23)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30

test at functions/test/integration/member-profile-media.integration.test.js:184:1
[31m✖ profile gallery lists only through the authenticated visibility gate [90m(7.40123ms)[39m[39m
  Error: Could not load the default credentials. Browse to https://cloud.google.com/docs/authentication/getting-started for more information.
      at GoogleAuth.getApplicationDefaultAsync (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:287:15)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async GoogleAuth._GoogleAuth_determineClient (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:834:32)
      at async GoogleAuth.getClient (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/node_modules/google-auth-library/build/src/auth/googleauth.js:698:20)
      at async GrpcClient._getCredentials (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/grpc.js:145:24)
      at async GrpcClient.createStub (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/google-gax/build/src/grpc.js:318:23)
  Caused by: Error
      at _firestore._traceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:438:27)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30
      at NoopContextManager.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/context/NoopContextManager.js:14:19)
      at ContextAPI.with (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/api/context.js:51:46)
      at NoopTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/NoopTracer.js:54:31)
      at ProxyTracer.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@opentelemetry/api/build/src/trace/ProxyTracer.js:27:24)
      at EnabledTraceUtil.startActiveSpan (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:102:28)
      at WriteBatch.commit (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/write-batch.js:436:43)
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/reference/document-reference.js:350:31
      at /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@google-cloud/firestore/build/src/telemetry/enabled-trace-util.js:110:30

test at functions/test/integration/member-profile-media.integration.test.js:216:1
[31m✖ avatar expiry applies Mawda default during a legal hold but delays object erasure until release [90m(3.240923ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/member-profile-media.integration.test.js:217:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at process.processTicksAndRejections (node:internal/process/task_queues:104:5)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/message-legal-hold.integration.test.js:29:1
[31m✖ owner message legal hold suspends seven-day text deletion and release resumes it [90m(8.615153ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/message-legal-hold.integration.test.js:30:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/owner-audit-export.integration.test.js:25:1
[31m✖ owner audit export pages preserve sequence, redact raw text and retain integrity hashes [90m(16.084385ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/owner-audit-export.integration.test.js:26:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/owner-entitlement-grants.integration.test.js:27:1
[31m✖ owner free grant is MFA-gated, audited, coin-neutral, idempotent and repeatable [90m(14.224539ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/owner-entitlement-grants.integration.test.js:28:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/owner-entitlement-grants.integration.test.js:142:1
[31m✖ bulk owner grants report partial failures and safely replay successful targets [90m(3.093846ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/owner-entitlement-grants.integration.test.js:143:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/premium-profile.integration.test.js:38:1
[31m✖ premium profile features enforce entitlements, count unique views, and rank boosts safely [90m(16.274154ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/premium-profile.integration.test.js:39:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/premium-profile.integration.test.js:162:1
[31m✖ real store purchases flow into the member profile and disappear when their entitlement expires [90m(4.202769ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/premium-profile.integration.test.js:163:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/premium-profile.integration.test.js:271:1
[31m✖ concurrent retries of the same store purchase debit the wallet only once [90m(3.052538ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/premium-profile.integration.test.js:272:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/push-token.integration.test.js:13:1
[31m✖ member FCM tokens are scoped, hashed, replaceable and deactivatable [90m(16.362154ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/push-token.integration.test.js:14:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/push-token.integration.test.js:44:1
[31m✖ incomplete member profiles cannot register push tokens [90m(1.239385ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/push-token.integration.test.js:45:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/room-events.integration.test.js:16:1
[31m✖ room event lifecycle is owner-controlled, age-scoped and RSVP-idempotent [90m(11.611461ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/room-events.integration.test.js:17:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/room-rental.integration.test.js:16:1
[31m✖ room rental plans are editable only by MFA owner and expose versioned published prices [90m(11.266154ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/room-rental.integration.test.js:17:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/room-rental.integration.test.js:39:1
[31m✖ member room rental debits atomically, renews idempotently, transfers and closes with audit trail [90m(4.775154ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/room-rental.integration.test.js:40:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/room-rental.integration.test.js:172:1
[31m✖ scheduled rental expiry freezes for grace period then closes without deleting records [90m(3.321538ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/room-rental.integration.test.js:173:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/safety-cases.integration.test.js:34:1
[31m✖ safety report, owner decision, member appeal and owner appeal resolution are private and idempotent [90m(9.503692ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/safety-cases.integration.test.js:35:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/specialized-role-capacity.integration.test.js:46:1
[31m✖ Admin Media and general production supervisor assignments enforce five seats independently [90m(21.809769ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/specialized-role-capacity.integration.test.js:47:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/specialized-role-capacity.integration.test.js:76:1
[31m✖ concurrent owner assignments cannot oversubscribe the fifth Admin Media seat [90m(2.655923ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/specialized-role-capacity.integration.test.js:77:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/specialized-role-capacity.integration.test.js:102:1
[31m✖ Team Production Supervisor remains open-ended [90m(1.006384ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/specialized-role-capacity.integration.test.js:103:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/sticker-lifecycle-gates.integration.test.js:23:1
[31m✖ published sticker lifecycle supports catalog, direct send, idempotent replay and expiry denial [90m(16.315077ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/sticker-lifecycle-gates.integration.test.js:24:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/store-catalog.integration.test.js:13:1
[31m✖ store catalog owner edits are version-checked and atomically audited [90m(16.590692ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/store-catalog.integration.test.js:14:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/store-gifting.integration.test.js:22:1
[31m✖ store gift debits sender and grants recipient once with immutable terms [90m(9.216077ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/store-gifting.integration.test.js:23:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/test-persona-interaction.integration.test.js:10:1
[31m✖ seeded Mawdda member personas can transact with each other inside the isolated lab [90m(12.448539ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/test-persona-interaction.integration.test.js:11:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/wallet-store.integration.test.js:28:1
[31m✖ coin transfer atomically writes both wallet ledgers and platform commission; retries are idempotent [90m(11.442385ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/wallet-store.integration.test.js:29:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.start (node:internal/test_runner/test:1177:17)
      at startSubtestAfterBootstrap (node:internal/test_runner/harness:385:17) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/wallet-store.integration.test.js:123:1
[31m✖ coin transfer rejects a suspended account and leaves both balances unchanged [90m(2.915154ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/wallet-store.integration.test.js:124:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async startSubtestAfterBootstrap (node:internal/test_runner/harness:385:3) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/wallet-store.integration.test.js:153:1
[31m✖ coin transfer rejects an ineligible recipient and insufficient sender balance without partial writes [90m(3.079077ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/wallet-store.integration.test.js:154:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/wallet-store.integration.test.js:203:1
[31m✖ store purchase atomically charges, records receipt and ledger, grants entitlement, and is idempotent [90m(3.841615ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/wallet-store.integration.test.js:204:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/wallet-store.integration.test.js:293:1
[31m✖ owner catalog publication fails closed on a corrupt prior version [90m(1.817231ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/wallet-store.integration.test.js:294:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/wallet-store.integration.test.js:320:1
[31m✖ owner catalog seeds approved features as ready while keeping purchases disabled [90m(1.084923ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/wallet-store.integration.test.js:321:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/wallet-store.integration.test.js:344:1
[31m✖ owner economy pricing never seeds commercial defaults and publishes immutable per-service policy versions [90m(1.448615ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/wallet-store.integration.test.js:345:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/wallet-store.integration.test.js:447:1
[31m✖ manual coin package request issues no coins until owner verifies external payment; approval is atomic and idempotent [90m(4.706539ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/wallet-store.integration.test.js:448:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/wallet-store.integration.test.js:602:1
[31m✖ custom coin request is negotiated manually and a withdrawn request cannot be credited [90m(4.89477ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/wallet-store.integration.test.js:603:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/wallet-store.integration.test.js:646:1
[31m✖ owner live streams are scoped to owner direct chats or active rooms and are idempotent [90m(4.649615ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/wallet-store.integration.test.js:647:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/wallet-store.integration.test.js:777:1
[31m✖ every shipped premium store category charges once and grants its matching entitlement [90m(3.474077ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/wallet-store.integration.test.js:778:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/wallet-store.integration.test.js:947:1
[31m✖ owner wallet reconciliation is read-only and reports unorderable history as incomplete [90m(1.083ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/wallet-store.integration.test.js:948:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/integration/wallet-store.integration.test.js:996:1
[31m✖ store catalog version refuses increment beyond the safe integer boundary [90m(0.917538ms)[39m[39m
  AssertionError [ERR_ASSERTION]: Firestore emulator is required
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/integration/wallet-store.integration.test.js:997:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1306:25)
      at Test.processPendingSubtests (node:internal/test_runner/test:897:18)
      at Test.postRun (node:internal/test_runner/test:1447:19)
      at Test.run (node:internal/test_runner/test:1372:12)
      at async Test.processPendingSubtests (node:internal/test_runner/test:897:7) {
    generatedMessage: false,
    code: 'ERR_ASSERTION',
    actual: undefined,
    expected: true,
    operator: '==',
    diff: 'simple'
  }

test at functions/test/rules/firestore.rules.test.js:55:1
[31m✖ a member can read only their own profile [90m(3.344846ms)[39m[39m
  Error: The host and port of the firestore emulator must be specified. (You may wrap the test script with `firebase emulators:exec './your-test-script'` to enable automatic discovery, or specify manually via initializeTestEnvironment({firestore: {host, port}}).
      at assertEmulatorRunning (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:357:19)
      at initializeTestEnvironment (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:492:9)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:21:15)
      at TestHook.runInAsyncScope (node:async_hooks:227:14)
      at TestHook.run (node:internal/test_runner/test:1306:25)
      at TestHook.run (node:internal/test_runner/test:1651:18)
      at TestHook.run (node:internal/util:602:20)
      at Test.createHook (node:internal/test_runner/test:1040:33)
      at test.before (node:internal/test_runner/harness:424:12)
      at Object.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:20:6)

test at functions/test/rules/firestore.rules.test.js:65:1
[31m✖ members cannot self-assign biometric verification or mutate server-managed profiles [90m(0.398384ms)[39m[39m
  Error: The host and port of the firestore emulator must be specified. (You may wrap the test script with `firebase emulators:exec './your-test-script'` to enable automatic discovery, or specify manually via initializeTestEnvironment({firestore: {host, port}}).
      at assertEmulatorRunning (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:357:19)
      at initializeTestEnvironment (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:492:9)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:21:15)
      at TestHook.runInAsyncScope (node:async_hooks:227:14)
      at TestHook.run (node:internal/test_runner/test:1306:25)
      at TestHook.run (node:internal/test_runner/test:1651:18)
      at TestHook.run (node:internal/util:602:20)
      at Test.createHook (node:internal/test_runner/test:1040:33)
      at test.before (node:internal/test_runner/harness:424:12)
      at Object.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:20:6)

test at functions/test/rules/firestore.rules.test.js:78:1
[31m✖ a member can read their own wallet ledger but cannot write it [90m(0.211692ms)[39m[39m
  Error: The host and port of the firestore emulator must be specified. (You may wrap the test script with `firebase emulators:exec './your-test-script'` to enable automatic discovery, or specify manually via initializeTestEnvironment({firestore: {host, port}}).
      at assertEmulatorRunning (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:357:19)
      at initializeTestEnvironment (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:492:9)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:21:15)
      at TestHook.runInAsyncScope (node:async_hooks:227:14)
      at TestHook.run (node:internal/test_runner/test:1306:25)
      at TestHook.run (node:internal/test_runner/test:1651:18)
      at TestHook.run (node:internal/util:602:20)
      at Test.createHook (node:internal/test_runner/test:1040:33)
      at test.before (node:internal/test_runner/harness:424:12)
      at Object.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:20:6)

test at functions/test/rules/firestore.rules.test.js:98:1
[31m✖ only a sender or recipient can read a transfer document [90m(0.209461ms)[39m[39m
  Error: The host and port of the firestore emulator must be specified. (You may wrap the test script with `firebase emulators:exec './your-test-script'` to enable automatic discovery, or specify manually via initializeTestEnvironment({firestore: {host, port}}).
      at assertEmulatorRunning (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:357:19)
      at initializeTestEnvironment (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:492:9)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:21:15)
      at TestHook.runInAsyncScope (node:async_hooks:227:14)
      at TestHook.run (node:internal/test_runner/test:1306:25)
      at TestHook.run (node:internal/test_runner/test:1651:18)
      at TestHook.run (node:internal/util:602:20)
      at Test.createHook (node:internal/test_runner/test:1040:33)
      at test.before (node:internal/test_runner/harness:424:12)
      at Object.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:20:6)

test at functions/test/rules/firestore.rules.test.js:116:1
[31m✖ platform settings and all other server-managed documents are denied [90m(0.385154ms)[39m[39m
  Error: The host and port of the firestore emulator must be specified. (You may wrap the test script with `firebase emulators:exec './your-test-script'` to enable automatic discovery, or specify manually via initializeTestEnvironment({firestore: {host, port}}).
      at assertEmulatorRunning (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:357:19)
      at initializeTestEnvironment (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:492:9)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:21:15)
      at TestHook.runInAsyncScope (node:async_hooks:227:14)
      at TestHook.run (node:internal/test_runner/test:1306:25)
      at TestHook.run (node:internal/test_runner/test:1651:18)
      at TestHook.run (node:internal/util:602:20)
      at Test.createHook (node:internal/test_runner/test:1040:33)
      at test.before (node:internal/test_runner/harness:424:12)
      at Object.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:20:6)

test at functions/test/rules/firestore.rules.test.js:132:1
[31m✖ media metadata and access audit collections are server-only [90m(0.223154ms)[39m[39m
  Error: The host and port of the firestore emulator must be specified. (You may wrap the test script with `firebase emulators:exec './your-test-script'` to enable automatic discovery, or specify manually via initializeTestEnvironment({firestore: {host, port}}).
      at assertEmulatorRunning (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:357:19)
      at initializeTestEnvironment (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:492:9)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:21:15)
      at TestHook.runInAsyncScope (node:async_hooks:227:14)
      at TestHook.run (node:internal/test_runner/test:1306:25)
      at TestHook.run (node:internal/test_runner/test:1651:18)
      at TestHook.run (node:internal/util:602:20)
      at Test.createHook (node:internal/test_runner/test:1040:33)
      at test.before (node:internal/test_runner/harness:424:12)
      at Object.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:20:6)

test at functions/test/rules/firestore.rules.test.js:151:1
[31m✖ biometric requests, playback grants and verification audit records are server-only [90m(0.236307ms)[39m[39m
  Error: The host and port of the firestore emulator must be specified. (You may wrap the test script with `firebase emulators:exec './your-test-script'` to enable automatic discovery, or specify manually via initializeTestEnvironment({firestore: {host, port}}).
      at assertEmulatorRunning (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:357:19)
      at initializeTestEnvironment (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:492:9)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:21:15)
      at TestHook.runInAsyncScope (node:async_hooks:227:14)
      at TestHook.run (node:internal/test_runner/test:1306:25)
      at TestHook.run (node:internal/test_runner/test:1651:18)
      at TestHook.run (node:internal/util:602:20)
      at Test.createHook (node:internal/test_runner/test:1040:33)
      at test.before (node:internal/test_runner/harness:424:12)
      at Object.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:20:6)

test at functions/test/rules/firestore.rules.test.js:166:1
[31m✖ featured-ad viewing, reward-policy, campaign-version, financial-ledger and audit paths are server-only [90m(0.324384ms)[39m[39m
  Error: The host and port of the firestore emulator must be specified. (You may wrap the test script with `firebase emulators:exec './your-test-script'` to enable automatic discovery, or specify manually via initializeTestEnvironment({firestore: {host, port}}).
      at assertEmulatorRunning (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:357:19)
      at initializeTestEnvironment (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:492:9)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:21:15)
      at TestHook.runInAsyncScope (node:async_hooks:227:14)
      at TestHook.run (node:internal/test_runner/test:1306:25)
      at TestHook.run (node:internal/test_runner/test:1651:18)
      at TestHook.run (node:internal/util:602:20)
      at Test.createHook (node:internal/test_runner/test:1040:33)
      at test.before (node:internal/test_runner/harness:424:12)
      at Object.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:20:6)

test at functions/test/rules/firestore.rules.test.js:29:6
[31m✖ /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js [90m(1.822538ms)[39m[39m
  TypeError: Cannot read properties of undefined (reading 'cleanup')
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/firestore.rules.test.js:30:13)
      at TestHook.runInAsyncScope (node:async_hooks:227:14)
      at TestHook.run (node:internal/test_runner/test:1306:25)
      at TestHook.run (node:internal/test_runner/test:1651:18)
      at TestHook.run (node:internal/util:602:20)
      at Test.runHook (node:internal/test_runner/test:1198:20)
      at after (node:internal/test_runner/test:1251:20)
      at Test.run (node:internal/test_runner/test:1332:13)

test at functions/test/rules/storage.rules.test.js:25:1
[31m✖ Storage denies uploads and downloads for signed-in and anonymous clients [90m(7.315461ms)[39m[39m
  Error: The host and port of the storage emulator must be specified. (You may wrap the test script with `firebase emulators:exec './your-test-script'` to enable automatic discovery, or specify manually via initializeTestEnvironment({storage: {host, port}}).
      at assertEmulatorRunning (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:357:19)
      at initializeTestEnvironment (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/node_modules/@firebase/rules-unit-testing/dist/index.cjs.js:496:9)
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/storage.rules.test.js:13:15)
      at TestHook.runInAsyncScope (node:async_hooks:227:14)
      at TestHook.run (node:internal/test_runner/test:1306:25)
      at TestHook.run (node:internal/test_runner/test:1651:18)
      at TestHook.run (node:internal/util:602:20)
      at Test.createHook (node:internal/test_runner/test:1040:33)
      at test.before (node:internal/test_runner/harness:424:12)
      at Object.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/storage.rules.test.js:12:6)

test at functions/test/rules/storage.rules.test.js:21:6
[31m✖ /data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/storage.rules.test.js [90m(1.483692ms)[39m[39m
  TypeError: Cannot read properties of undefined (reading 'cleanup')
      at TestContext.<anonymous> (/data/data/com.termux/files/home/mawdda_phase00_audit/mawda-platform/functions/test/rules/storage.rules.test.js:22:13)
      at TestHook.runInAsyncScope (node:async_hooks:227:14)
      at TestHook.run (node:internal/test_runner/test:1306:25)
      at TestHook.run (node:internal/test_runner/test:1651:18)
      at TestHook.run (node:internal/util:602:20)
      at Test.runHook (node:internal/test_runner/test:1198:20)
      at after (node:internal/test_runner/test:1251:20)
      at Test.run (node:internal/test_runner/test:1332:13)

test at scanner/test/processors.integration.test.js:117:3
[31m✖ real gif processor emits a bounded, provenance-bound derivative [90m(56.049847ms)[39m[39m
  Error: spawn ffmpeg ENOENT
      at ChildProcess._handle.onexit (node:internal/child_process:287:19)
      at onErrorNT (node:internal/child_process:508:16)
      at process.processTicksAndRejections (node:internal/process/task_queues:90:21) {
    errno: -2,
    code: 'ENOENT',
    syscall: 'spawn ffmpeg',
    path: 'ffmpeg',
    spawnargs: [ '-nostdin', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'color=c=red:s=32x32:r=2', '-t', '1', '-loop', '0', '/data/data/com.termux/files/usr/tmp/mawadda-processor-test-CNfuUu/source.gif' ],
    cmd: 'ffmpeg -nostdin -v error -y -f lavfi -i color=c=red:s=32x32:r=2 -t 1 -loop 0 /data/data/com.termux/files/usr/tmp/mawadda-processor-test-CNfuUu/source.gif',
    stdout: '',
    stderr: ''
  }

test at scanner/test/processors.integration.test.js:117:3
[31m✖ real audio processor emits a bounded, provenance-bound derivative [90m(22.321616ms)[39m[39m
  Error: spawn ffmpeg ENOENT
      at ChildProcess._handle.onexit (node:internal/child_process:287:19)
      at onErrorNT (node:internal/child_process:508:16)
      at process.processTicksAndRejections (node:internal/process/task_queues:90:21) {
    errno: -2,
    code: 'ENOENT',
    syscall: 'spawn ffmpeg',
    path: 'ffmpeg',
    spawnargs: [ '-nostdin', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=1', '-c:a', 'pcm_s16le', '/data/data/com.termux/files/usr/tmp/mawadda-processor-test-ZtTVza/source.wav' ],
    cmd: 'ffmpeg -nostdin -v error -y -f lavfi -i sine=frequency=440:duration=1 -c:a pcm_s16le /data/data/com.termux/files/usr/tmp/mawadda-processor-test-ZtTVza/source.wav',
    stdout: '',
    stderr: ''
  }

test at scanner/test/processors.integration.test.js:117:3
[31m✖ real video processor emits a bounded, provenance-bound derivative [90m(17.499693ms)[39m[39m
  Error: spawn ffmpeg ENOENT
      at ChildProcess._handle.onexit (node:internal/child_process:287:19)
      at onErrorNT (node:internal/child_process:508:16)
      at process.processTicksAndRejections (node:internal/process/task_queues:90:21) {
    errno: -2,
    code: 'ENOENT',
    syscall: 'spawn ffmpeg',
    path: 'ffmpeg',
    spawnargs: [ '-nostdin', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'testsrc2=size=64x64:rate=5:duration=1', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '/data/data/com.termux/files/usr/tmp/mawadda-processor-test-5KhTEP/source.mp4' ],
    cmd: 'ffmpeg -nostdin -v error -y -f lavfi -i testsrc2=size=64x64:rate=5:duration=1 -c:v libx264 -pix_fmt yuv420p /data/data/com.termux/files/usr/tmp/mawadda-processor-test-5KhTEP/source.mp4',
    stdout: '',
    stderr: ''
  }

test at scanner/test/processors.integration.test.js:117:3
[31m✖ real document processor emits a bounded, provenance-bound derivative [90m(125.586077ms)[39m[39m
  Error: Command failed: python3 -c from reportlab.pdfgen import canvas; import sys; c=canvas.Canvas(sys.argv[1]); c.drawString(40,800,'Mawda safe document test'); c.save() /data/data/com.termux/files/usr/tmp/mawadda-processor-test-74wRUS/source.pdf
  Traceback (most recent call last):
    File "<string>", line 1, in <module>
      from reportlab.pdfgen import canvas; import sys; c=canvas.Canvas(sys.argv[1]); c.drawString(40,800,'Mawda safe document test'); c.save()
      ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  ModuleNotFoundError: No module named 'reportlab'
  
      at genericNodeError (node:internal/errors:985:15)
      at wrappedFn (node:internal/errors:539:14)
      at ChildProcess.exithandler (node:child_process:417:12)
      at ChildProcess.emit (node:events:509:28)
      at maybeClose (node:internal/child_process:1124:16)
      at ChildProcess._handle.onexit (node:internal/child_process:306:5) {
    code: 1,
    killed: false,
    signal: null,
    cmd: "python3 -c from reportlab.pdfgen import canvas; import sys; c=canvas.Canvas(sys.argv[1]); c.drawString(40,800,'Mawda safe document test'); c.save() /data/data/com.termux/files/usr/tmp/mawadda-processor-test-74wRUS/source.pdf",
    stdout: '',
    stderr: `Traceback (most recent call last):\n  File "<string>", line 1, in <module>\n    from reportlab.pdfgen import canvas; import sys; c=canvas.Canvas(sys.argv[1]); c.drawString(40,800,'Mawda safe document test'); c.save()\n    ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\nModuleNotFoundError: No module named 'reportlab'\n`
  }

test at scanner/test/processors.integration.test.js:168:3
[31m✖ real audio processor accepts a recording at the exact 60-second ceiling for chat [90m(28.935923ms)[39m[39m
  Error: spawn ffmpeg ENOENT
      at ChildProcess._handle.onexit (node:internal/child_process:287:19)
      at onErrorNT (node:internal/child_process:508:16)
      at process.processTicksAndRejections (node:internal/process/task_queues:90:21) {
    errno: -2,
    code: 'ENOENT',
    syscall: 'spawn ffmpeg',
    path: 'ffmpeg',
    spawnargs: [ '-nostdin', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=60', '-c:a', 'pcm_s16le', '/data/data/com.termux/files/usr/tmp/mawdda-audio-boundary-test-bwhiNA/exact-limit.wav' ],
    cmd: 'ffmpeg -nostdin -v error -y -f lavfi -i sine=frequency=440:duration=60 -c:a pcm_s16le /data/data/com.termux/files/usr/tmp/mawdda-audio-boundary-test-bwhiNA/exact-limit.wav',
    stdout: '',
    stderr: ''
  }

test at scanner/test/processors.integration.test.js:194:3
[31m✖ real audio processor rejects recordings beyond 60 seconds for chat [90m(14.030539ms)[39m[39m
  Error: spawn ffmpeg ENOENT
      at ChildProcess._handle.onexit (node:internal/child_process:287:19)
      at onErrorNT (node:internal/child_process:508:16)
      at process.processTicksAndRejections (node:internal/process/task_queues:90:21) {
    errno: -2,
    code: 'ENOENT',
    syscall: 'spawn ffmpeg',
    path: 'ffmpeg',
    spawnargs: [ '-nostdin', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=60.1', '-c:a', 'pcm_s16le', '/data/data/com.termux/files/usr/tmp/mawdda-audio-limit-test-bLLJm6/over-limit.wav' ],
    cmd: 'ffmpeg -nostdin -v error -y -f lavfi -i sine=frequency=440:duration=60.1 -c:a pcm_s16le /data/data/com.termux/files/usr/tmp/mawdda-audio-limit-test-bLLJm6/over-limit.wav',
    stdout: '',
    stderr: ''
  }

test at scanner/test/processors.integration.test.js:168:3
[31m✖ real audio processor accepts a recording at the exact 60-second ceiling for room [90m(13.658462ms)[39m[39m
  Error: spawn ffmpeg ENOENT
      at ChildProcess._handle.onexit (node:internal/child_process:287:19)
      at onErrorNT (node:internal/child_process:508:16)
      at process.processTicksAndRejections (node:internal/process/task_queues:90:21) {
    errno: -2,
    code: 'ENOENT',
    syscall: 'spawn ffmpeg',
    path: 'ffmpeg',
    spawnargs: [ '-nostdin', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=60', '-c:a', 'pcm_s16le', '/data/data/com.termux/files/usr/tmp/mawdda-audio-boundary-test-qUtZEB/exact-limit.wav' ],
    cmd: 'ffmpeg -nostdin -v error -y -f lavfi -i sine=frequency=440:duration=60 -c:a pcm_s16le /data/data/com.termux/files/usr/tmp/mawdda-audio-boundary-test-qUtZEB/exact-limit.wav',
    stdout: '',
    stderr: ''
  }

test at scanner/test/processors.integration.test.js:194:3
[31m✖ real audio processor rejects recordings beyond 60 seconds for room [90m(14.337461ms)[39m[39m
  Error: spawn ffmpeg ENOENT
      at ChildProcess._handle.onexit (node:internal/child_process:287:19)
      at onErrorNT (node:internal/child_process:508:16)
      at process.processTicksAndRejections (node:internal/process/task_queues:90:21) {
    errno: -2,
    code: 'ENOENT',
    syscall: 'spawn ffmpeg',
    path: 'ffmpeg',
    spawnargs: [ '-nostdin', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=60.1', '-c:a', 'pcm_s16le', '/data/data/com.termux/files/usr/tmp/mawdda-audio-limit-test-rb3NsY/over-limit.wav' ],
    cmd: 'ffmpeg -nostdin -v error -y -f lavfi -i sine=frequency=440:duration=60.1 -c:a pcm_s16le /data/data/com.termux/files/usr/tmp/mawdda-audio-limit-test-rb3NsY/over-limit.wav',
    stdout: '',
    stderr: ''
  }

test at scanner/test/processors.integration.test.js:219:1
[31m✖ static sticker inspection accepts only bounded PNG and WebP assets [90m(11.60823ms)[39m[39m
  Error: spawn ffmpeg ENOENT
      at ChildProcess._handle.onexit (node:internal/child_process:287:19)
      at onErrorNT (node:internal/child_process:508:16)
      at process.processTicksAndRejections (node:internal/process/task_queues:90:21) {
    errno: -2,
    code: 'ENOENT',
    syscall: 'spawn ffmpeg',
    path: 'ffmpeg',
    spawnargs: [ '-nostdin', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'color=c=blue:s=32x32', '-frames:v', '1', '-c:v', 'png', '/data/data/com.termux/files/usr/tmp/mawadda-static-sticker-test-ir9SSo/source.png' ],
    cmd: 'ffmpeg -nostdin -v error -y -f lavfi -i color=c=blue:s=32x32 -frames:v 1 -c:v png /data/data/com.termux/files/usr/tmp/mawadda-static-sticker-test-ir9SSo/source.png',
    stdout: '',
    stderr: ''
  }

test at scanner/test/processors.integration.test.js:250:1
[31m✖ animated sticker inspection rejects GIFs exceeding five seconds [90m(13.882384ms)[39m[39m
  Error: spawn ffmpeg ENOENT
      at ChildProcess._handle.onexit (node:internal/child_process:287:19)
      at onErrorNT (node:internal/child_process:508:16)
      at process.processTicksAndRejections (node:internal/process/task_queues:90:21) {
    errno: -2,
    code: 'ENOENT',
    syscall: 'spawn ffmpeg',
    path: 'ffmpeg',
    spawnargs: [ '-nostdin', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'color=c=red:s=32x32:r=2', '-t', '6', '-loop', '0', '/data/data/com.termux/files/usr/tmp/mawadda-long-sticker-test-0vSGIo/source.gif' ],
    cmd: 'ffmpeg -nostdin -v error -y -f lavfi -i color=c=red:s=32x32:r=2 -t 6 -loop 0 /data/data/com.termux/files/usr/tmp/mawadda-long-sticker-test-0vSGIo/source.gif',
    stdout: '',
    stderr: ''
  }

test at scanner/test/processors.integration.test.js:260:1
[31m✖ sticker inspection derives actual GIF metadata and sanitized animation stays within the sticker ceiling [90m(13.636846ms)[39m[39m
  Error: spawn ffmpeg ENOENT
      at ChildProcess._handle.onexit (node:internal/child_process:287:19)
      at onErrorNT (node:internal/child_process:508:16)
      at process.processTicksAndRejections (node:internal/process/task_queues:90:21) {
    errno: -2,
    code: 'ENOENT',
    syscall: 'spawn ffmpeg',
    path: 'ffmpeg',
    spawnargs: [ '-nostdin', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'color=c=red:s=32x32:r=2', '-t', '1', '-loop', '0', '/data/data/com.termux/files/usr/tmp/mawadda-sticker-test-pDLFqD/source.gif' ],
    cmd: 'ffmpeg -nostdin -v error -y -f lavfi -i color=c=red:s=32x32:r=2 -t 1 -loop 0 /data/data/com.termux/files/usr/tmp/mawadda-sticker-test-pDLFqD/source.gif',
    stdout: '',
    stderr: ''
  }):** Verified Pass ().
- **Media Capacity Integration Test (Firestore Emulator):** Verified Pass ().
- **Server-Authoritative Invariants:** , authoritative plan pricing, idempotency, atomic transactions, 4-hour retention policy, and server-side Media Saver checks remain intact.

## 3. Sovereign Safety Boundary Declaration
- No merge or push to  in either repository.
- No deployment, production release, or Firebase production resource/data modifications ( / ).
- No Firebase Blaze billing enabled; no iOS app registration or Bundle ID () modified.
- No live retention deletion worker activated.
- No laboratory source code or configuration modified; no laboratory workflows, tests, harnesses, or 5,000-persona simulations executed.
