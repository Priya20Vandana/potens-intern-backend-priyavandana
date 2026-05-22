# Potens Intern Take-Home · Backend · Priya Vandana

## What This Is
A Profile-to-Recommendation REST API that matches a user profile against a catalogue of 15 Indian Government Welfare Schemes and returns the top 3 matches with reasoning.

**Domain:** Indian Government Welfare Schemes  
**Stack:** Node.js · Express · PostgreSQL

---

## How to Run

### Prerequisites
- Node.js v20+
- PostgreSQL 17 running locally
- A database named `potens_recommend`

### Setup
git clone https://github.com/YOUR_USERNAME/potens-intern-backend-priyavandana
cd potens-intern-backend-priyavandana
npm install

Create a .env file:

PORT=3000
DATABASE_URL=postgresql://postgres:yourpassword@localhost:5432/potens_recommend
ADMIN_TOKEN=supersecretadmintoken123

Run migrations and seed:
npm run migrate
npm run seed

Start the server:
npm run dev

Run tests:
npm test

---

## API Endpoints

### Public
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | / | Health check |
| POST | /recommend | Get top 3 scheme recommendations for a profile |

### Admin Protected (header: x-admin-token)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /items | List all schemes |
| GET | /items/:id | Get single scheme |
| POST | /items | Create scheme |
| PUT | /items/:id | Update scheme |
| DELETE | /items/:id | Delete scheme |
| GET | /items/explain/:id | Get eligibility logic in plain language |

---

## POST /recommend — Example

Request:
{
  "name": "Priya",
  "age": 22,
  "income": 150000,
  "gender": "female",
  "occupation": "student",
  "state": "Maharashtra"
}

Response:
{
  "profile": { "name": "Priya", "age": 22 },
  "recommendations": [
    {
      "rank": 1,
      "scheme_name": "Ayushman Bharat PM-JAY",
      "match_score": 8,
      "reasoning": "..."
    }
  ]
}

---

## Design Decisions

**Why Government Schemes?**
Potens builds civic and ops software. A scheme-matching engine felt relevant to their domain and allowed non-trivial eligibility rules (age, income, gender, occupation).

**Why PostgreSQL?**
PostgreSQL was preferred by the brief. I chose it for consistency and to show comfort with a production-grade database.

**Scoring Logic**
Each scheme is scored against the profile on 5 dimensions: age (hard filter), income (hard filter), gender (hard filter), occupation (soft match +2), state (soft match +1). Hard filters eliminate ineligible schemes entirely. Soft matches affect ranking. Top 3 by score are returned.

**Admin Auth**
API key via x-admin-token header. Simple and auditable. Sufficient for a 24-hour build.

---

## What is Broken or Unfinished
- No pagination on GET /items
- Reasoning is rule-based, not LLM-generated
- No rate limiting on /recommend endpoint
- No input sanitization beyond null checks

## What I Would Build Next
- Add caching (Redis) on /recommend with a 5-minute TTL
- Auto-generate OpenAPI spec using swagger-jsdoc
- Add a /subscribe webhook endpoint
- Replace rule-based reasoning with an LLM-generated explanation
- Add pagination and filtering to GET /items

---

## Tests
6 unit tests covering:
- Valid profile returns recommendations
- Missing fields returns 400
- Impossible age returns empty results
- Boundary age (18) matches correctly
- Response has correct structure
- Unauthorized request returns 401

---

```markdown
## AI Use Log

| Tool | Approx Messages | What I used it for |
|------|----------------|---------------------|
| Claude (claude.ai) | ~65 messages | Used as a learning guide since I'm not so used to Node/Express/PostgreSQL. It explained concepts, helped me understand why each piece of code works, and helped debug a Jest + Windows path issue.  |
```