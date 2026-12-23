import {
    defineQuery,
    defineMutation,
    useBrazierQuery,
    useBrazierMutation
} from "../../packages/react/src/index.js";

interface User {
    id: number;
    name: string;
}

const userEndpoint = defineQuery<{ id: number }, User>({
    queryKey: ({ id }) => ["users", id],
    request: (client, { id }) => client.get<User>(`/users/${id}`)
});

const healthEndpoint = defineQuery({
    queryKey: ["health"],
    request: (client) => client.get<boolean>("/health")
});

const createUser = defineMutation<{ name: string }, User>({
    request: (client, variables) => client.post<User>("/users", variables)
});

function checkPublicTypes() {
    const user = useBrazierQuery(userEndpoint, {
        params: { id: 42 },
        select: (data) => data.name
    });

    const name: string | undefined = user.data;

    useBrazierQuery(healthEndpoint);

    const mutation = useBrazierMutation(createUser);

    mutation.mutate({ name: "Ada" });

    // @ts-expect-error Parameters are required.
    useBrazierQuery(userEndpoint);

    // @ts-expect-error Incorrect mutation variables.
    mutation.mutate({ name: 42 });

    void name;
}

void checkPublicTypes;