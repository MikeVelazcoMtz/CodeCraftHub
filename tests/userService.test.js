const userService = require('../src/services/userService');

describe('User Service', () => {
    it('should hash password', async () => {
        const hashedPassword = await userService.hashPassword('password');
        expect(hashedPassword).not.toEqual('password');
    });
});
