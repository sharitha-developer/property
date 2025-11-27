export type loginAction = {
    email?: string,
    password?: string
}

export type userActionData = {
    errors: {
        email: string,
        password: string,
        general: string
    },
    values: { email?: string }

}