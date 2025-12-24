import chalk from "chalk";

export const errorText = (text: string) => {
    chalk.red(text)
}

export const warningText = (text: string) => {
    chalk.yellow(text)
}

export const infoText = (text: string) => {
    chalk.blue(text)
}

export const successText = (text: string) => {
    chalk.green(text)
}