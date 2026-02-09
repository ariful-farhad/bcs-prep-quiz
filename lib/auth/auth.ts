import { betterAuth } from 'better-auth';
import { mongodbAdapter } from 'better-auth/adapters/mongodb';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { admin } from 'better-auth/plugins';
// import { initializeUserBoard } from '../init-user-board';
import connectDB from '../db';

const mongooseInstance = await connectDB();
const client = mongooseInstance.connection.getClient();
const db = client.db();

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  plugins: [
    admin(), // This adds role-based access control (RBAC) capabilities
  ],
  session: {
    cookieCache: {
      enabled: true,
      maxAge: 60 * 60,
    },
  },
  emailAndPassword: {
    enabled: true,
  },
  user: {
    fields: {
      role: {
        type: 'string',
        defaultValue: 'user', // "user" or "admin"
      },
    },
  },

  // databaseHooks: {
  //   user: {
  //     create: {
  //       after: async (user) => {
  //         if (user.id) {
  //           await initializeUserBoard(user.id);
  //         }
  //       },
  //     },
  //   },
  // },
});

export async function getSession() {
  const result = await auth.api.getSession({
    headers: await headers(),
  });
  return result;
}

export async function signOut() {
  const result = await auth.api.signOut({
    headers: await headers(),
  });

  if (result.success) {
    redirect('/sign-in');
  }
}
