import { Inngest } from "inngest";
import connectDB from "@/lib/connectDB";
import User from "@/models/User";

const inngest = new Inngest({ id: "user-events" });

// 🟢 Create User
export const createUser = inngest.createFunction(
  { id: "create-user", event: "clerk/user.created" }, // ✅ match Clerk's exact event name
  async ({ event }) => {
    const { id, first_name, last_name, email_addresses, image_url } = event.data;

    const userData = {
      clerkId: id,
      firstName: first_name,
      lastName: last_name,
      email: email_addresses[0]?.email_address || "", // ✅ correct email property
      imageUrl: image_url,
    };

    await connectDB();
    await User.create(userData);
    return { success: true };
  }
);

// 🟢 Update User
export const updateUser = inngest.createFunction(
  { id: "update-user", event: "clerk/user.updated" }, // ✅ exact name
  async ({ event }) => {
    const { id, first_name, last_name, email_addresses, image_url } = event.data;

    const userData = {
      firstName: first_name,
      lastName: last_name,
      email: email_addresses[0]?.email_address || "",
      imageUrl: image_url,
    };

    await connectDB();
    await User.findByIdAndUpdate(id, userData); // ✅ correct method name
    return { success: true };
  }
);

// 🟢 Delete User
export const deleteUser = inngest.createFunction(
  { id: "delete-user", event: "clerk/user.deleted" }, // ✅ exact name
  async ({ event }) => {
    const { id } = event.data;

    await connectDB();
    await User.findByIdAndDelete(id); // ✅ correct method name
    return { success: true };
  }
);
