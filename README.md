# playwright-api-tests

Automated API test suite using Playwright's request context — covering GET, POST, PUT, and DELETE requests with response validation against the JSONPlaceholder REST API.

## 🧪 Test Coverage

| Spec File | Tests | Coverage |
|---|---|---|
| `get.spec.js` | 9 | Fetching posts, users, comments, status codes, response shape, headers |
| `post.spec.js` | 8 | Creating resources, ID assignment, content-type, edge cases |
| `put.spec.js` | 8 | Updating resources, ID preservation, content-type, edge cases |
| `delete.spec.js` | 8 | Deleting resources, empty response body, sequential deletion |
| **Total** | **33** | **All four core HTTP methods — GET, POST, PUT, DELETE** |

## 🏗️ Project Structure

```
playwright-api-tests/
├── tests/                  # Spec files
│   ├── get.spec.js
│   ├── post.spec.js
│   ├── put.spec.js
│   └── delete.spec.js
├── utils/                  # Shared test data
│   └── testData.js
├── .github/workflows/      # GitHub Actions CI/CD
│   └── playwright.yml
└── playwright.config.js    # Playwright configuration
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
git clone https://github.com/eallenreignermaninang/playwright-api-tests.git
cd playwright-api-tests
npm install
npx playwright install
```

### Running Tests

Run the full suite:
```bash
npx playwright test
```

Run a specific spec file:
```bash
npx playwright test tests/get.spec.js
```

View the HTML report:
```bash
npx playwright show-report
```

## ⚙️ Configuration

- **Base URL:** `https://jsonplaceholder.typicode.com`
- **Headers:** `Accept: application/json`, `Content-Type: application/json`
- **No browser required** — API tests run without launching a browser

## 🔄 CI/CD

This project uses GitHub Actions to automatically run the full test suite on every push and pull request. Results are available in the Actions tab.

## 🛠️ Tech Stack

- [Playwright](https://playwright.dev/) — Test framework and request context
- JavaScript — Language
- JSONPlaceholder — Public REST API used as test target
- GitHub Actions — CI/CD

## 📝 Notes

JSONPlaceholder is a fake REST API — DELETE and PUT requests are simulated and do not permanently modify data. Tests account for this known limitation with flexible assertions where appropriate.