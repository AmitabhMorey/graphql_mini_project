import fetch from 'node-fetch';

const TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6ImFkbWluMSIsInJvbGUiOiJBRE1JTiIsImlhdCI6MTc3MjA1MjA2OCwiZXhwIjoxNzcyMTM4NDY4fQ.RO1FaM1ubZZjqD588bBXDh75aVGT_fEo4fprc2IBWC0';
const URL = 'http://localhost:4000/graphql';

async function runTest(name: string, query: string, variables = {}) {
  console.log(`\n--- Running Test: ${name} ---`);
  const response = await fetch(URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${TOKEN}`
    },
    body: JSON.stringify({ query, variables })
  });

  const result = (await response.json()) as any;
  if (result.errors) {
    console.error(`❌ FAILED: ${name}`);
    console.error(JSON.stringify(result.errors, null, 2));
    return false;
  }

  console.log(`✅ SUCCESS: ${name}`);
  console.log(JSON.stringify(result.data, null, 2));
  return true;
}

const queries = [
  {
    name: "1. Get all doctors with department",
    query: `
      query {
        doctors {
          id
          firstName
          lastName
          specialization
          department {
            name
          }
        }
      }
    `
  },
  {
    name: "2. Schedule appointment",
    query: `
      mutation {
        createAppointment(input: {
          patientId: "p1"
          doctorId: "doc1"
          appointmentDate: "${new Date(Date.now() + 86400000).toISOString()}"
          notes: "Annual checkup"
        }) {
          appointment {
            id
            appointmentDate
            status
          }
        }
      }
    `
  },
  {
    name: "3. Add medical record",
    query: `
      mutation {
        createMedicalRecord(input: {
          patientId: "p1"
          doctorId: "doc1"
          diagnosis: "Common cold"
          prescription: "Rest and fluids"
        }) {
          medicalRecord {
            id
            diagnosis
            recordDate
          }
        }
      }
    `
  },
  {
    name: "4. Get patient appointments & records",
    query: `
      query {
        patients(where: { id: { eq: "p1" } }) {
          firstName
          lastName
          appointments {
            doctor { firstName }
            appointmentDate
            status
          }
          medicalRecords {
            diagnosis
            recordDate
          }
        }
      }
    `
  },
  {
    name: "5. Get doctor's appointments for a date",
    query: `
      query {
        doctors(where: { id: { eq: "doc1" } }) {
          firstName
          lastName
          appointments(where: { appointmentDate: { eq: "2028-03-01T10:00:00Z" } }) {
            patient { firstName }
            appointmentDate
            status
          }
        }
      }
    `
  },
  {
    name: "0. Introspection",
    query: `
      query {
        __type(name: "Doctor") {
          fields {
            name
            args {
              name
              type { name kind }
            }
          }
        }
      }
    `
  }
];

async function runAll() {
  for (const q of queries) {
    // if (q.name.includes("0.")) continue;
    await runTest(q.name, q.query);
  }
}


runAll().catch(console.error);
