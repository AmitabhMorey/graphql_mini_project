const fetch = require('node-fetch');
const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImFkbWluMSIsInJvbGUiOiJBRE1JTiIsImlhdCI6MTc3MjA1MjA2OCwiZXhwIjoxNzcyMTM4NDY4fQ.RO1FaM1ubZZjqD588bBXDh75aVGT_fEo4fprc2IBWC0';

async function t() {
  const r = await fetch('http://localhost:4000/graphql', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify({ query: `query { __type(name: "IDScalarFilters") { inputFields { name } } }` })
  });
  console.log(await r.text());
}
t();
