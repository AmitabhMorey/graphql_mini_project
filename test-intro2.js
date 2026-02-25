import fetch from 'node-fetch';
const q = `query { __type(name: "DoctorAppointmentsConnectionWhere") { inputFields { name } } }`;
fetch('http://localhost:4000/graphql', {
  method: 'POST',
  headers: {'Content-Type': 'application/json'},
  body: JSON.stringify({query: q})
}).then(r => r.json()).then(d => console.log(JSON.stringify(d, null, 2)));
