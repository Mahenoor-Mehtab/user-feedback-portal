import NextAuth from "next-auth";
import { authOptions } from "./options";

const handle = NextAuth(authOptions);