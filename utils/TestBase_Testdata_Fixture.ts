import { test as base } from '@playwright/test';

export const customTest = base.extend<{TestDataforOrder: { username: string; password: string;}}>({
    TestDataforOrder: async ({}, use) => {
        await use({
            username: "anshikaseervi@gmail.com",
            password: "Anshika@00"
        });
    }
});