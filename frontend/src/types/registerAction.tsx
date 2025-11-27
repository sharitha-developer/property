export type RegisterErrors = {
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    general?: string;
}

export type RegisterActionData = {
    errors?: RegisterErrors;
    errorsNode?: string,
    values?: {
        name?: string;
        email?: string;
    };
};