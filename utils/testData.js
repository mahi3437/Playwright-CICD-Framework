
const testData = {
    validUser: {
        username: 'admin',
        password: 'Admin@123'
    },

    invalidUser: {
        username: 'wronguser',
        password: 'wrongpassword'
    },

    expectedMessages: {
        loginError: 'Invalid username or password',
        welcomeMessage: 'Hello, admin'
    },

    loginScenarios: [
        {
            name: 'Valid login',
            username: 'admin',
            password: 'Admin@123',
            expectedMessage: 'Hello, admin',
            shouldLogin: true
        },
        {
            name: 'Invalid username and password',
            username: 'wronguser',
            password: 'wrong123',
            expectedMessage: 'Invalid username or password',
            shouldLogin: false
        },
        {
            name: 'Invalid password',
            username: 'admin',
            password: 'wrong123',
            expectedMessage: 'Invalid username or password',
            shouldLogin: false
        },
        {
            name: 'Invalid username',
            username: 'wronguser',
            password: 'Admin@123',
            expectedMessage: 'Invalid username or password',
            shouldLogin: false
        }
    ]
};

export default testData;
