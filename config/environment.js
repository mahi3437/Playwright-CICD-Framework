const environments = {
    qa: {
        baseURL: 'http://127.0.0.1:3000'
    },

    staging: {
        baseURL: 'http://127.0.0.1:4000'
    },

    production: {
        baseURL: 'http://127.0.0.1:5000'
    }
};

const selectedEnvironment =
    process.env.TEST_ENV || 'qa';

const environment =
    environments[selectedEnvironment];

if (!environment) {
    throw new Error(
        `Invalid environment: ${selectedEnvironment}`
    );
}

export default environment;