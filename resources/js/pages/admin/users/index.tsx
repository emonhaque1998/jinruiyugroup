import { Head, Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

type Role = 'admin' | 'user' | 'super admin';

type UserRow = {
    id: number;
    name: string;
    email: string;
    role: Role;
    isSuperAdmin: boolean;
};

type Props = {
    users: UserRow[];
    currentUserId: number;
};

function UserRoleRow({
    user,
    currentUserId,
}: {
    user: UserRow;
    currentUserId: number;
}) {
    const form = useForm<{ role: Role }>({ role: user.role });
    const isCurrentUser = user.id === currentUserId;

    function updateRole(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.patch(`/admin/users/${user.id}/role`, {
            preserveScroll: true,
        });
    }

    return (
        <tr className="border-b border-sidebar-border/60 last:border-0">
            <td className="px-4 py-4">
                <p className="font-medium">{user.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                    {user.email}
                </p>
            </td>
            <td className="px-4 py-4">
                <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium capitalize">
                    {user.role}
                </span>
            </td>
            <td className="px-4 py-4">
                {user.isSuperAdmin ? (
                    <span className="text-xs text-muted-foreground">
                        Protected super admin
                    </span>
                ) : isCurrentUser ? (
                    <span className="text-xs text-muted-foreground">
                        Your account
                    </span>
                ) : (
                    <form
                        onSubmit={updateRole}
                        className="flex flex-wrap items-center gap-2"
                    >
                        <select
                            aria-label={`Role for ${user.name}`}
                            value={form.data.role}
                            onChange={(event) => {
                                const nextRole = event.target.value;

                                if (
                                    nextRole === 'admin' ||
                                    nextRole === 'user'
                                ) {
                                    form.setData('role', nextRole);
                                }
                            }}
                            className="h-9 rounded-md border border-input bg-background px-2 text-sm"
                        >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                        <button
                            type="submit"
                            disabled={
                                form.processing || form.data.role === user.role
                            }
                            className="rounded-md bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Save role
                        </button>
                        {form.errors.role && (
                            <p
                                role="alert"
                                className="w-full text-xs text-destructive"
                            >
                                {form.errors.role}
                            </p>
                        )}
                    </form>
                )}
            </td>
        </tr>
    );
}

export default function UserRolesIndex({ users, currentUserId }: Props) {
    return (
        <>
            <Head title="User roles" />
            <div className="flex flex-1 flex-col gap-6 p-4 sm:p-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-sm font-medium text-muted-foreground">
                            Administration
                        </p>
                        <h1 className="mt-1 text-2xl font-semibold tracking-tight">
                            User roles
                        </h1>
                        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                            Choose whether an account is a standard user or an
                            admin. Admins can manage products and user roles.
                            Super admin access is protected and can only be
                            granted from the server command line.
                        </p>
                    </div>
                    <Link
                        href="/admin/users/create"
                        className="inline-flex items-center rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
                    >
                        Create user
                    </Link>
                </div>
                <section className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-background dark:border-sidebar-border">
                    <div className="border-b border-sidebar-border/60 px-4 py-3 text-sm font-medium">
                        {users.length}{' '}
                        {users.length === 1 ? 'account' : 'accounts'}
                    </div>
                    {users.length ? (
                        <div className="overflow-x-auto">
                            <table className="w-full min-w-[620px] text-left text-sm">
                                <thead className="bg-muted/50 text-xs text-muted-foreground">
                                    <tr>
                                        <th className="px-4 py-3 font-medium">
                                            User
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Current role
                                        </th>
                                        <th className="px-4 py-3 font-medium">
                                            Change role
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((user) => (
                                        <UserRoleRow
                                            key={user.id}
                                            user={user}
                                            currentUserId={currentUserId}
                                        />
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <p className="px-4 py-10 text-center text-sm text-muted-foreground">
                            No user accounts found.
                        </p>
                    )}
                </section>
            </div>
        </>
    );
}
