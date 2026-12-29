import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

type UserForm = {
    name: string;
    email: string;
    role: 'user' | 'admin';
};

export default function CreateUser() {
    const form = useForm<UserForm>({
        name: '',
        email: '',
        role: 'user',
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/admin/users');
    }

    return (
        <>
            <Head title="Create user" />
            <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
                <div>
                    <p className="text-sm font-medium text-muted-foreground">
                        Administration
                    </p>
                    <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                        Create user
                    </h1>
                    <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                        We will email the new user links to set a password and
                        verify their email address. Super admin access can only
                        be granted from the server command line.
                    </p>
                </div>
                <form
                    onSubmit={submit}
                    className="max-w-2xl space-y-5 rounded-xl border border-sidebar-border/70 bg-background p-5 sm:p-8 dark:border-sidebar-border"
                >
                    <div>
                        <label
                            htmlFor="name"
                            className="mb-2 block text-sm font-medium"
                        >
                            Name
                        </label>
                        <input
                            id="name"
                            value={form.data.name}
                            onChange={(event) =>
                                form.setData('name', event.target.value)
                            }
                            autoComplete="name"
                            required
                            maxLength={255}
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        />
                        {form.errors.name && (
                            <p className="mt-1 text-xs text-destructive">
                                {form.errors.name}
                            </p>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="email"
                            className="mb-2 block text-sm font-medium"
                        >
                            Email
                        </label>
                        <input
                            id="email"
                            type="email"
                            value={form.data.email}
                            onChange={(event) =>
                                form.setData('email', event.target.value)
                            }
                            autoComplete="email"
                            required
                            maxLength={255}
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        />
                        {form.errors.email && (
                            <p className="mt-1 text-xs text-destructive">
                                {form.errors.email}
                            </p>
                        )}
                    </div>
                    <div>
                        <label
                            htmlFor="role"
                            className="mb-2 block text-sm font-medium"
                        >
                            Role
                        </label>
                        <select
                            id="role"
                            value={form.data.role}
                            onChange={(event) => {
                                const role = event.target.value;

                                if (role === 'user' || role === 'admin') {
                                    form.setData('role', role);
                                }
                            }}
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                        {form.errors.role && (
                            <p className="mt-1 text-xs text-destructive">
                                {form.errors.role}
                            </p>
                        )}
                    </div>
                    <div className="flex flex-col-reverse gap-3 border-t border-sidebar-border/60 pt-5 sm:flex-row sm:justify-end">
                        <Link
                            href="/admin/users"
                            className="inline-flex items-center justify-center rounded-md border border-input px-4 py-2.5 text-sm font-medium hover:bg-muted"
                        >
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            disabled={form.processing}
                            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            {form.processing
                                ? 'Sending invitation...'
                                : 'Create and invite'}
                        </button>
                    </div>
                </form>
            </div>
        </>
    );
}
