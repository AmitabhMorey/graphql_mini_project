# Hospital Patient Management System (HPMS)

Built using the conceptual **Antigravity Framework**, utilizing Apollo Server, GraphQL Engine, and Neo4j Graph Database.

## Features Let's Review:

### Graph Data Modeling (Neo4j)
Why a Graph Database over Relational (SQL)?
- **Advantage:** Relationships in healthcare (Patient -> Appointment -> Doctor -> Department) are first-class citizens traversing highly connected datasets in sub-milliseconds without expensive JOINs.
- **Data Model utilized:** Nodes \`(:Patient)\`, \`(:Doctor)\`, \`(:Department)\`, \`(:Appointment)\`, \`(:MedicalRecord)\`. Patterns exactly match the requirements.

### Advanced GraphQL Architecture
- **Schema-First Design:** Implemented explicitly to guarantee type safety across API boundaries using \`@neo4j/graphql\`. Filtering, sorting, nested queries are natively generated.
- **REST vs GraphQL in healthcare:** REST endpoints often over-fetch or under-fetch (e.g., getting a Patient usually requires secondary requests for their medical records or appointments). GraphQL solves this by requesting an exact tree graph of patient -> appointments -> doctor in one request.

### Security Implementation 
- **Role-Based Access Control (RBAC):** Token-based authorization ensures Repectionists can create appointments and patients, whereas Doctors manage records, and Admins oversee the entire graph dataset.
- **Depth-Limit:** Custom GraphQL Middleware protection is wired into the Apollo Server validation pipeline avoiding malicious deeply-nested graph queries.

### Real-Time Capabilities (WebSockets)
Instead of polling, Subscriptions push live events (\`appointmentCreated\`, \`appointmentStatusUpdated\`) instantly down to clients over standard ws:// pathways.

## Setup & Running

**Prerequisites:** Node.js v18+ & Neo4j Desktop (or AuraDB).

1. Install Dependencies
   \`\`\`bash
   npm install
   \`\`\`
2. Confgure Database Context (\`.env\` file automatically created for you):
   \`\`\`env
   NEO4J_URI=neo4j://localhost:7687
   NEO4J_USER=neo4j
   NEO4J_PASSWORD=password
   \`\`\`
3. Seed the initial state and JWT tokens
   \`\`\`bash
   npx tsx src/scripts/seed.ts
   \`\`\`
4. Run the Dev Server
   \`\`\`bash
   npm run dev
   \`\`\`

Navigate to \`http://localhost:4000/graphql\` for the Sandbox Playground. Provide the generated JWT tokens in standard HTTP Header notation (\`Authorization: Bearer <token>\`).
