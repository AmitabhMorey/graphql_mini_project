import neo4j from 'neo4j-driver';
import dotenv from 'dotenv';

dotenv.config();

const { NEO4J_URI, NEO4J_USER, NEO4J_PASSWORD } = process.env;

export const driver = neo4j.driver(
    NEO4J_URI || 'neo4j://localhost:7687',
    neo4j.auth.basic(NEO4J_USER || 'neo4j', NEO4J_PASSWORD || 'password')
);

export const checkConnection = async () => {
    try {
        const serverInfo = await driver.getServerInfo();
        console.log(`Connected to Neo4j ✅`);
        console.log(`Connection detailed info: \n${JSON.stringify(serverInfo, null, 2)}`);
    } catch (error) {
        console.error('Failed to connect to Neo4j:', error);
    }
};
