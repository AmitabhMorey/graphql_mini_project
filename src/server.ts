import express from 'express';
import { createServer } from 'http';
import { ApolloServer } from '@apollo/server';
// @ts-ignore
import { expressMiddleware } from '@as-integrations/express4';
import { Neo4jGraphQL } from '@neo4j/graphql';
import { WebSocketServer } from 'ws';
// @ts-ignore
import { useServer } from 'graphql-ws/use/ws';
import { makeExecutableSchema } from '@graphql-tools/schema';

import { driver, checkConnection } from './db/neo4j';
import { typeDefs } from './schema';
import { resolvers } from './schema/resolvers';
import { authMiddleware, depthLimitValidator } from './middleware/validation';
import dotenv from 'dotenv';
import cors from 'cors';

dotenv.config();
const PORT = process.env.PORT || 4000;

async function bootstrap() {
    await checkConnection();

    const neoSchema = new Neo4jGraphQL({
        typeDefs,
        resolvers,
        driver
    });

    const app = express();
    const httpServer = createServer(app);

    const wsServer = new WebSocketServer({
        server: httpServer,
        path: '/graphql',
    });

    const schema = await neoSchema.getSchema();

    // Real-time Subscriptions setup
    const serverCleanup = useServer({ schema }, wsServer);

    const server = new ApolloServer({
        schema,
        validationRules: [depthLimitValidator(5) as any], // Depth limit 5
        plugins: [
            {
                async serverWillStart() {
                    return {
                        async drainServer() {
                            await serverCleanup.dispose();
                        },
                    };
                },
            },
            {
                async requestDidStart() {
                    return {
                        async didEncounterErrors(requestContext) {
                            console.error('GraphQL Error:', requestContext.errors);
                        },
                    };
                },
            }
        ],
    });

    await server.start();

    app.use(
        '/graphql',
        cors<cors.CorsRequest>(),
        express.json(),
        expressMiddleware(server, {
            context: async ({ req }: any) => {
                const { user } = authMiddleware(req);
                // Custom context for RBAC and Neo4j
                return { user, driver };
            },
        }),
    );

    httpServer.listen(PORT, () => {
        console.log("🚀 Server ready at http://localhost:" + PORT + "/graphql (Antigravity Framework style)");
        console.log("🚀 Subscriptions ready at ws://localhost:" + PORT + "/graphql");
    });
}

bootstrap().catch((err) => console.error(err));
