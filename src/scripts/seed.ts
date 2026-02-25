import { driver } from '../db/neo4j';
import { generateToken } from '../auth/jwt';

async function seed() {
    const session = driver.session();
    try {
        // Clear existing data (caution: drops everything)
        await session.run('MATCH (n) DETACH DELETE n');
        console.log('Database cleared.');

        // Seed Departments
        await session.run(
            "CREATE (:Department {id: 'd1', name: 'Cardiology', building: 'A', floor: 2}) " +
            "CREATE (:Department {id: 'd2', name: 'Neurology', building: 'B', floor: 3})"
        );
        console.log('Departments Created.');

        // Seed Doctors
        await session.run(
            "MATCH (dept1:Department {id: 'd1'}) " +
            "MATCH (dept2:Department {id: 'd2'}) " +
            "CREATE (doc1:Doctor {id: 'doc1', firstName: 'Alice', lastName: 'Smith', specialization: 'Cardiology', licenseNumber: 'LIC-001'}) " +
            "CREATE (doc2:Doctor {id: 'doc2', firstName: 'Bob', lastName: 'Jones', specialization: 'Neurology', licenseNumber: 'LIC-002'}) " +
            "CREATE (doc1)-[:BELONGS_TO]->(dept1) " +
            "CREATE (doc2)-[:BELONGS_TO]->(dept2)"
        );
        console.log('Doctors Created.');

        // Seed Patient
        await session.run(
            "CREATE (p1:Patient {id: 'p1', firstName: 'John', lastName: 'Doe', dateOfBirth: '1990-01-01T00:00:00Z', bloodType: 'O+', phone: '1234567890', address: '123 Main St'})"
        );
        console.log('Patients Created.');

        // Provide JWT tokens for testing
        console.log('\\n--- TEST TOKENS ---');
        console.log('ADMIN Token:\\n', generateToken({ id: 'admin1', role: 'ADMIN' }));
        console.log('\\nDOCTOR Token (Dr. Alice Smith):\\n', generateToken({ id: 'doc1', role: 'DOCTOR' }));
        console.log('\\nRECEPTIONIST Token:\\n', generateToken({ id: 'rec1', role: 'RECEPTIONIST' }));
        console.log('-------------------\\n');

    } catch (error) {
        console.error('Error seeding DB:', error);
    } finally {
        await session.close();
        await driver.close();
    }
}

seed().then(() => console.log('Seeding complete.'));
