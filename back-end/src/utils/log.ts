export const info = (message: string): void => {
    console.log(`\x1b[34m${message}\x1b[0m`); // Blue
};

export const success = (message: string): void => {
    console.log(`\x1b[32m${message}\x1b[0m`); // Green
};

export const warning = (message: string): void => {
    console.log(`\x1b[33m${message}\x1b[0m`); // Yellow
};

export const error = (message: string): void => {
    console.log(`\x1b[31m${message}\x1b[0m`); // Red
};