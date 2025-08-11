import fastify from 'fastify';
import cors from '@fastify/cors';

const server = fastify({ logger: true });

server.register(cors, {
    origin: "*",
});

const teams = [
    { id: 1, name: "ferrari" },
    { id: 2, name: "red bull" },
    { id: 3, name: "mercedes" },
];

const drivers = [
    { id: 1, name: "Charles Leclerc", team: "ferrari" },
    { id: 2, name: "Carlos Sainz", team: "ferrari" },
    { id: 3, name: "Max Verstappen", team: "red bull" },
    { id: 4, name: "Sergio Pérez", team: "red bull" },
    { id: 5, name: "Lewis Hamilton", team: "mercedes" },
    { id: 6, name: "George Russell", team: "mercedes" },
];

server.get("/teams", async (request, response) => {
    response.type("application/json").code(200);

    return {teams};
    }
);

server.get("/drivers", async (request, response) => {
    response.type("application/json").code(200);
    return {drivers};
    }
);

interface DriverParams {
    id: string;
}

server.get<{Params: DriverParams}>("/drivers/:id", async (request, response) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find(driver => driver.id === id);
    if (!driver) {
        response.status(404).send({ error: "Driver not found" });
        return;
    }
    response.type("application/json").code(200);
    return { driver };
    }
);

server.listen({ port: 3333 }, () => {
    console.log("Server innit");
    }
);